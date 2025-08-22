package com.utkarsh.portfolio.controller;

import com.utkarsh.portfolio.model.Project;
import com.utkarsh.portfolio.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {
    private final ProjectRepository repo;

    @GetMapping
    public List<Project> list() { return repo.findAll(); }
}
