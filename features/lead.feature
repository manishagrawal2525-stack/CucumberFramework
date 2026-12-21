Feature: Lead Functionality

Scenario: Valid Login
    Given user should be on login page
    When user enter the valid crdentials
    Then verify lead creation with following details
      | lastname | company |
      | modi     | BJP     |
      | Shah     | BJP     |
    And user can see validated the logout link