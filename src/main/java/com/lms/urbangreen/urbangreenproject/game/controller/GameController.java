package com.lms.urbangreen.urbangreenproject.game.controller;


import com.lms.urbangreen.urbangreenproject.game.entity.GameEntity;
import com.lms.urbangreen.urbangreenproject.game.service.GameService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/game")
public class GameController {

    private final GameService service;

    public GameController(GameService service) {
        this.service = service;
    }

    @PostMapping("/save")
    public ResponseEntity<String> saveGame(@RequestBody GameEntity entity) {
        service.save(entity);
        return ResponseEntity.ok("saved");
    }

    @GetMapping("/load")
    public GameEntity load(@RequestParam int userId) {
        return service.loadLatestGame(userId);
    }
}

