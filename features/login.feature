Feature: Login Functionality

Scenario: Valid Login
Given user should be on login page
When user enter the valid crdentials
Then user should be logged in
And user can see validated the logout link

Scenario: Invalid login
Given user should be on login page
When user passing invalid credentials
Then user should be navigated to login page
And user can see the error msg