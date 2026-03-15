package com.weave.repository;

import com.weave.entity.Icebreaker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface IcebreakerRepository extends JpaRepository<Icebreaker, UUID> {
}
