Feature: EngageCloud_Leads
   @Leads
    Scenario: Creating the Lead ,Qualify,Convert and collabrations
     Given Login into EngageCloud application 
     When Creating the leads form sales section
     Then Leads should be created and present in the grid
     When Editing the lead 
     Then All edited details should be visible in UI
     When Clicking on Qualify Button
     Then Lead should get Qualified and visible in UI
     When Clicking on Convert Button
     Then Lead should be get converted and it should also present in Opportunity Module
     When User adds a note in collaboration
     Then The note should be visible in activity timelineand notes should be visible in UI
     When User sends an email in collaboration
     Then The email should be visible in activity timeline
     When User uploads attachment
     Then Attachment should be visible
     When User creates task
     Then Task should be visible
     When User click on Logout Button
     Then User should get redirect to login page
   
   @Leads
    Scenario:Rejecting the Lead,Filters,Advance-Search and deleting the lead
     Given Login into EngageCloud application 
     When Creating the leads form sales section
     Then Leads should be created and present in the grid
     When Clicking on Reject button
     Then Leads should get Rejected and Rejected title should be visible in UI

   @Inbound
    Scenario:Validating Inbound Missed-Call,Dropped-Call,CTI-UsageReport
     Given Login into EngageCloud application
     When Login as customer in platform-B Production Environment
     Then Customer should get logged in and dailer should be visible


     












