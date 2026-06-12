package com.example.clms.user;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;

    @Column(unique = true, nullable = false)
    private String email;

    private String password;



    @Enumerated(EnumType.STRING)
    private Role role;

    private boolean active = true;
    public String getEmail() { return email; }
    public Role getRole() { return role; }
    public Long getId() { return id; }
    public String getPassword() {return password ;}
    public String getFullName(){return fullName;}
}