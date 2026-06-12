package com.example.clms.course;

import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/employee/courses")
@RequiredArgsConstructor
public class EmployeeCourseController {

    private final CourseRepository courseRepository;

    @GetMapping
    public List<CourseSummaryResponse> getCourses(@RequestParam(required = false) String search) {
        List<Course> courses = search != null && !search.isBlank()
                ? courseRepository.findByActiveTrueAndTitleContainingIgnoreCase(search)
                : courseRepository.findByActiveTrue();

        return courses.stream()
                .map(this::toSummary)
                .toList();
    }

    @GetMapping("/{id}")
    @Transactional(readOnly = true)
    public CourseDetailResponse getCourse(@PathVariable Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        return toDetail(course);
    }

    private CourseSummaryResponse toSummary(Course course) {
        return new CourseSummaryResponse(
                course.getId(),
                course.getTitle(),
                course.getCategory(),
                course.getDescription(),
                course.getDueDate()
        );
    }

    private CourseDetailResponse toDetail(Course course) {
        return new CourseDetailResponse(
                course.getId(),
                course.getTitle(),
                course.getCategory(),
                course.getDescription(),
                course.getDueDate(),
                course.getModules().stream()
                        .sorted(Comparator.comparing(CourseModule::getModuleOrder, Comparator.nullsLast(Integer::compareTo)))
                        .map(module -> new CourseDetailResponse.ModuleResponse(
                                module.getId(),
                                module.getTitle(),
                                module.getModuleOrder(),
                                module.getSections().stream()
                                        .sorted(Comparator.comparing(CourseSection::getSectionOrder, Comparator.nullsLast(Integer::compareTo)))
                                        .map(section -> new CourseDetailResponse.SectionResponse(
                                                section.getId(),
                                                section.getTitle(),
                                                section.getMaterialType(),
                                                section.getMaterialUrl(),
                                                section.getSectionOrder()
                                        ))
                                        .toList()
                        ))
                        .toList()
        );
    }
}
