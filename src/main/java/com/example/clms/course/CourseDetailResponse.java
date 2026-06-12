package com.example.clms.course;

import java.time.LocalDate;
import java.util.List;

public record CourseDetailResponse(
        Long id,
        String title,
        String category,
        String description,
        LocalDate dueDate,
        List<ModuleResponse> modules
) {
    public record ModuleResponse(
            Long id,
            String title,
            Integer moduleOrder,
            List<SectionResponse> sections
    ) {}

    public record SectionResponse(
            Long id,
            String title,
            MaterialType materialType,
            String materialUrl,
            Integer sectionOrder
    ) {}
}
