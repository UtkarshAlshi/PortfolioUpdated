package com.utkarsh.portfolio.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Project {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank private String title;
    @Column(length = 2000) private String description;
    private String techStack;
    private String githubUrl;
    private String liveUrl;
    private String imageUrl;
}
