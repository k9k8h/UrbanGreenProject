package com.lms.urbangreen.urbangreenproject.admin.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;


@ControllerAdvice(basePackages = "com.lms.urbangreen.urbangreenproject.admin.controller")
public class AdminControllerAdvice {

    @ModelAttribute
    public void addActiveAttribute(HttpServletRequest request, Model model) {
        String uri = request.getRequestURI();

        if (uri.contains("/admin/adminUserManage")) {
            model.addAttribute("active", "adminUserManage");
        } else if (uri.contains("/admin/notices")) {
            model.addAttribute("active", "notices");
        } else if (uri.contains("/admin/comments")) {
            model.addAttribute("active", "comments");
        }
    }
}