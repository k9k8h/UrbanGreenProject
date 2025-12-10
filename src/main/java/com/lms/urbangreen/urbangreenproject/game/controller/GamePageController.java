package com.lms.urbangreen.urbangreenproject.game.controller;

import com.lms.urbangreen.urbangreenproject.user.entity.User;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class GamePageController {

    @GetMapping("/game")
    public String gamePage(Model model, HttpSession session) {

        // 로그인 정보 가져오기
        User loginUser = (User) session.getAttribute("loginUser");

        if (loginUser == null) {
            return "redirect:/login";
        }

        model.addAttribute("loginUserId", loginUser.getUserId());

        return "board/game";
    }
}
