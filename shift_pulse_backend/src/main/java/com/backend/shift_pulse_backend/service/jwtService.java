package com.backend.shift_pulse_backend.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwt;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureAlgorithm;
import org.springframework.beans.factory.annotation.Value;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;

//Class for generating and validating tokens after successful authentication
@Service
public class jwtService {

    @Value("${jwt.secret}")
    private String secretKey;

    public String generateSetupToken(String employeeNumber) {
        return Jwts.builder()
                .subject(employeeNumber)
                .claim("purpose", "setup")
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 10))
                .signWith(getSigningKey(), Jwts.SIG.HS256)
                .compact();
    }

    public String generateToken(UserDetails userDetails) {
        return Jwts.builder()
                .subject(userDetails.getUsername())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10))
                .signWith(getSigningKey(), Jwts.SIG.HS256)
                .compact();
    }

    public String extractSetupEmployeeNumber (String token) {
        Claims claims = extractClaims(token);
        if(!"setup".equals(claims.get("purpose"))){
            throw new JwtException("Not a setup token");
        }

        return claims.getSubject();
    }

    private SecretKey getSigningKey(){
        return Keys.hmacShaKeyFor(Decoders.BASE64.decode(secretKey));
    }

    private Claims extractClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String extractUsername (String token){
       Claims claims = extractClaims(token);
       if("setup".equals(claims.get("purpose"))){
           throw new JwtException("Not a login token");
       }
       return claims.getSubject();
    }

    public boolean isTokenValid(String token, UserDetails userDetails) {
        return extractUsername(token).equals(userDetails.getUsername())
                && !isTokenValid(token);
    }

    private boolean isTokenValid (String token){
        return extractClaims(token).getExpiration().before(new Date());

    }

}
