package com.lms.urbangreen.urbangreenproject;

import com.lms.urbangreen.urbangreenproject.lecture.entity.LectureCardDto;
import com.lms.urbangreen.urbangreenproject.lecture.service.LectureService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;

@Controller
@RequiredArgsConstructor
public class HomeController {
    private final LectureService lectureService;


    @GetMapping({"/", "/main"})
    public String showHomePage(org.springframework.ui.Model model) {
        List<LectureCardDto> courseList = lectureService.getLectureCards(6);

        model.addAttribute("courseList", courseList);
        return "main/main";
    }

    @GetMapping("/faq")
    public String faq() {
        return "main/faq";  // 화면 출력
    }

    @GetMapping("/privacy")
    public String privacy() {
        return "main/privacy";  // 화면 출력
    }

    @GetMapping("/terms")
    public String terms() {
        return "main/terms";  // 화면 출력
    }
}