package com.example.clms.config;

import com.example.clms.course.Course;
import com.example.clms.course.CourseModule;
import com.example.clms.course.CourseRepository;
import com.example.clms.course.CourseSection;
import com.example.clms.course.MaterialType;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
public class CourseDataSeeder implements CommandLineRunner {

    private final CourseRepository courseRepository;

    @Override
    public void run(String... args) {
        Course security = Course.builder()
                .title("Cyber Security Basics")
                .category("TECHNICAL")
                .description("Learn password safety, phishing detection, secure browsing, and reporting workflows.")
                .dueDate(LocalDate.now().plusDays(12))
                .active(true)
                .build();

        CourseModule securityIntro = module(security, "Module 1: Security Foundations", 1);
        securityIntro.setSections(List.of(
                section(securityIntro, "Welcome video", MaterialType.VIDEO,
                        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", 1),
                section(securityIntro, "Security checklist PDF", MaterialType.PDF,
                        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 2)
        ));

        CourseModule securityPolicy = module(security, "Module 2: Company Policy", 2);
        securityPolicy.setSections(List.of(
                section(securityPolicy, "Policy deck", MaterialType.PPT,
                        "https://file-examples.com/storage/fe5f98b931648c861fbd58b/2017/08/file_example_PPT_250kB.ppt", 1)
        ));
        security.setModules(List.of(securityIntro, securityPolicy));

        Course safety = Course.builder()
                .title("Workplace Safety")
                .category("COMPLIANCE")
                .description("Understand workplace incident prevention, emergency procedures, and safety reporting.")
                .dueDate(LocalDate.now().plusDays(7))
                .active(true)
                .build();

        CourseModule safetyModule = module(safety, "Module 1: Safety Essentials", 1);
        safetyModule.setSections(List.of(
                section(safetyModule, "Safety overview video", MaterialType.VIDEO,
                        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", 1),
                section(safetyModule, "Emergency procedure PDF", MaterialType.PDF,
                        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 2)
        ));
        safety.setModules(List.of(safetyModule));

        Course leadership = Course.builder()
                .title("Leadership 101")
                .category("HR")
                .description("Build communication habits, feedback skills, and people-management fundamentals.")
                .dueDate(LocalDate.now().plusDays(20))
                .active(true)
                .build();

        CourseModule leadershipModule = module(leadership, "Module 1: Communication", 1);
        leadershipModule.setSections(List.of(
                section(leadershipModule, "Feedback guide PDF", MaterialType.PDF,
                        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 1),
                section(leadershipModule, "Coaching basics video", MaterialType.VIDEO,
                        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", 2)
        ));
        leadership.setModules(List.of(leadershipModule));

        if (!courseRepository.existsByTitleIgnoreCase(security.getTitle())) {
            courseRepository.save(security);
        }

        if (!courseRepository.existsByTitleIgnoreCase(safety.getTitle())) {
            courseRepository.save(safety);
        }

        if (!courseRepository.existsByTitleIgnoreCase(leadership.getTitle())) {
            courseRepository.save(leadership);
        }
    }

    private CourseModule module(Course course, String title, int order) {
        return CourseModule.builder()
                .course(course)
                .title(title)
                .moduleOrder(order)
                .build();
    }

    private CourseSection section(CourseModule module, String title, MaterialType type, String materialUrl, int order) {
        return CourseSection.builder()
                .module(module)
                .title(title)
                .materialType(type)
                .materialUrl(materialUrl)
                .sectionOrder(order)
                .build();
    }
}
