package com.weave.repository;

import com.weave.entity.ExternalLink;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ExternalLinkRepository extends JpaRepository<ExternalLink, UUID> {
}
