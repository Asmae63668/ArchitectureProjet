package com.ebank.backend.web;

import com.ebank.backend.entities.AppUser;
import com.ebank.backend.repositories.AppUserRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import javax.crypto.SecretKey;
import java.security.Principal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class SecurityController {

    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private AppUserRepository appUserRepository; // <--- AJOUT
    @Autowired
    private PasswordEncoder passwordEncoder;     // <--- AJOUT

    public static final String SECRET_KEY = "HassanEbankSecretKeyHassanEbankSecretKeyHassanEbankSecretKey1234";

    @PostMapping("/login")
    public Map<String, String> login(String username, String password) {
        // ... (Ton code login existant ne change pas) ...
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(username, password)
        );
        Instant now = Instant.now();
        String scope = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(" "));
        SecretKey key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
        String jwtAccessToken = Jwts.builder()
                .setSubject(username)
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plus(60, ChronoUnit.MINUTES)))
                .claim("scope", scope)
                .signWith(key, SignatureAlgorithm.HS512)
                .compact();
        Map<String, String> idToken = new HashMap<>();
        idToken.put("accessToken", jwtAccessToken);
        return idToken;
    }

    // --- NOUVELLE FONCTIONNALITÉ : CHANGER MOT DE PASSE ---
    @PostMapping("/change-password")
    public void changePassword(@RequestParam String newPassword, Principal principal) {
        // Principal contient le nom de l'utilisateur connecté (grâce au Token)
        String username = principal.getName();
        AppUser appUser = appUserRepository.findByUsername(username);
        if (appUser != null) {
            appUser.setPassword(passwordEncoder.encode(newPassword)); // On crypte le nouveau mdp
            appUserRepository.save(appUser);
        } else {
            throw new RuntimeException("Utilisateur introuvable");
        }
    }
}