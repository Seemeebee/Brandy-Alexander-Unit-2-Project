package com.brandyalexander.unit2project.profile;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    private final UserProfileRepo profiles;

    public UserProfileController(UserProfileRepo profiles) {
        this.profiles = profiles;
    }

    @GetMapping
    public ResponseEntity<UserProfile> getProfile() {
        return profiles.findById(UserProfile.LOCAL_PROFILE_ID)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PutMapping
    public UserProfile saveProfile(@Valid @RequestBody ProfileRequest request) {
        return profiles.save(new UserProfile(request.displayName().strip()));
    }

    public record ProfileRequest(@NotBlank @Size(max = 40) String displayName) {
    }
}
