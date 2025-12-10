package com.lms.urbangreen.urbangreenproject.lecture.entity;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LectureCardDto {
    private String imgUrl;          // 강의 썸네일 이미지
    private String categoryName;    // 강의 대분류 (예: '텃밭')
    private String subCategoryName; // 강의 소분류 (예: '모종')
    private String title;           // 강의 제목
    private String instructorName;  // 강사명/닉네임
    private String content;         // 요약 또는 설명
}
