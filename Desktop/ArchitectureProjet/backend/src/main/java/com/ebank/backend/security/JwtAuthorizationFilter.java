package com.ebank.backend.security;

import com.ebank.backend.web.SecurityController;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collection;

public class JwtAuthorizationFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        // 1. Récupérer le token dans l'en-tête "Authorization"
        String authorizationToken = request.getHeader("Authorization");

        // 2. Vérifier si le token existe et commence par "Bearer "
        if (authorizationToken != null && authorizationToken.startsWith("Bearer ")) {
            try {
                // On enlève "Bearer " pour garder juste le token
                String jwt = authorizationToken.substring(7);

                // 3. On décrypte et vérifie la signature avec la MEME clé secrète
                Claims claims = Jwts.parserBuilder()
                        .setSigningKey(Keys.hmacShaKeyFor(SecurityController.SECRET_KEY.getBytes()))
                        .build()
                        .parseClaimsJws(jwt)
                        .getBody();

                // 4. On récupère l'utilisateur et ses rôles depuis le token
                String username = claims.getSubject();
                String roles = (String) claims.get("scope");

                // On transforme les rôles en format Spring Security
                Collection<GrantedAuthority> authorities = new ArrayList<>();
                for (String r : roles.split(" ")) {
                    authorities.add(new SimpleGrantedAuthority(r));
                }

                // 5. On authentifie l'utilisateur dans le contexte de Spring
                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(username, null, authorities);

                SecurityContextHolder.getContext().setAuthentication(authentication);

            } catch (Exception e) {
                // Si le token est expiré ou faux, on ne fait rien (l'accès sera refusé plus loin)
                response.setHeader("error-message", e.getMessage());
            }
        }

        // 6. On passe à la suite (vers le contrôleur ou le filtre suivant)
        filterChain.doFilter(request, response);
    }
}