package com.brandyalexander.unit2project;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
		"spring.datasource.url=jdbc:h2:mem:path_to_peace_test",
		"spring.datasource.username=sa",
		"spring.datasource.password=",
		"spring.jpa.hibernate.ddl-auto=create-drop"
})
class BrandyAlexanderUnit2ProjectApplicationTests {

    @Test
    void contextLoads() {
    }
}
