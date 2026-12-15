package com.brandyalexander.unit2project.profile;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "user_profiles")
public class UserProfile {

    public static final Long LOCAL_PROFILE_ID = 1L;

    @Id
    private Long id;

    @Column(name = "display_name", nullable = false, length = 40)
    private String displayName;

    protected UserProfile() {
    }

    public UserProfile(String displayName) {
        this.id = LOCAL_PROFILE_ID;
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
