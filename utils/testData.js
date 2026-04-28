exports.testData = {
    validUser: {
        // Generates dynamic username for signup
        firstName: 'John',
        lastName: 'Doe',
        email: `johndoe_${Date.now()}@example.com`,
        password: 'Password123!',
    },
    existingUser: {
        email: 'testuser_demo123@example.com',
        password: 'Password123!',
    },
    invalidUser: {
        email: 'invalid_user_random123@example.com',
        password: 'WrongPassword123!',
    }
};
