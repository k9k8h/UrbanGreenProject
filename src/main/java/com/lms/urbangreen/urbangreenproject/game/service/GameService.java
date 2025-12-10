package com.lms.urbangreen.urbangreenproject.game.service;


import com.lms.urbangreen.urbangreenproject.game.entity.GameEntity;
import com.lms.urbangreen.urbangreenproject.game.repository.GameJdbcRepository;
import org.springframework.stereotype.Service;

@Service
public class GameService {

    private final GameJdbcRepository repository;

    public GameService(GameJdbcRepository repository) {
        this.repository = repository;
    }

    public void save(GameEntity entity) {
        repository.save(entity);
    }

    public GameEntity loadLatestGame(int userId) {
        return repository.findLatestByUserId(userId);
    }
}
