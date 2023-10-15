# Report

#### Aims of this text
 - To conduct a High-Level analysis of the project proposal for FloydsBank.
 - Deconstructing the brief, interpreting requirements, and producing high-level diagrams to demonstrate understanding and support the initial phase of planning.
 - To clearly illustrate the relationships between stakeholders and the system, utilizing Use Case Diagrams, annotations and analyses.
 - To produce a high-level sequence diagram, illustrating the connection between all types of stakeholders, processes (functions) and the successive processes illustrated vertically-down.
 - To show the activities of the stakeholders and their interaction with processes, in series, using an activity diagram.
 - To produce HIGH-QUALITY personas, for each primary stakeholder, with a concise but useful user story. (4 per stakeholder)
 - Identify gaps in understanding and set actions to achieve better clarity

#### Requirements Brief
We have been approached by a major bank, FloydsBank, for an interesting new app for customers  it's for personal finance management, using data directly from their accounts, but in a different app. They've found out that many clients, especially families or those with several accounts, keep track of spending to Clarify manage their tight budgets. They want to know how much they really spend on different categories, and how much goes to fun casual spending for different things. Equally, they also want to know how much money they have left each month for fun and casual spending, so they don't accidentally spend money needed for bills. Some clients who are 'savers' do this too, but to maximise how much they can move into savings at the end of a month. Some clients, that are not worried about their budgets, might not be as worried about categorising everything, but still want to see what's spent, how much is still going to come out of the account before pay day, and what is free to use.

Some customers they spoke to (even single-account-single-customers) keep a total of how much money is exactly fixed every month for bills. They also use keep track to see which categories are definitely scheduled to go out, but are variable (like a phone bill). For these monthly variable payments, they want to set an 'average' or 'usual cost' for them that's the same every month, and update them with an exact amount when it has gone out of their account. Then this changes the 'spare money' amount, positively or negatively. Some clients also create a standard amount that is 'set aside' for e.g. food or gifts or for going out, or indeed 'for savings', so that their spare money amount doesn't include those amounts. As they spend on these set-aside categories, they subtract it from the set amount for that category. All this helps them calculate an available spare budget, which means, of course their logs are in reference to their 'normal' income, and those that have extra income sometimes add it to that month's income.

Some customers say they copy every expenditure into a separate log, give it a date, and categorise it, so that it comes out of the different categories (like the set aside categories), or just so they can see a total 'for all money spent on clothes'. I guess in the app they could categorise a shop the first time it comes up in the app, and then, by default, automatically categorise future spending at the same shop. However, customers pointed out that something might go in a different category (like a clothing item being a gift, rather than going under the clothing category), so they need to be able to change the default category for a transaction from a pre-recognised shop. People's categories vary from customer to customer, but all have similar types of categories - they all seem to be of type: fixed, variable, set aside, spare (and maybe unknown). So the rent category might be of type: fixed, and savings and clothing and going-out budgets, might all be of type: set-aside. They like to see totals for categories (e.g. 'car'). And they like to see totals for types (e.g. 'set-aside').

Multi-account-users might want to also see the above information as a single summary that calculated across all accounts, while still having the option to see a summary for each individual account. They might want to check that there is enough money left in one specific account for the plan for that account. But if they don't have multiple accounts, we don't want the app to show confusing and irrelevant functionality. Finally, joint-account users might want to see who has spent money -  need to find out more.

# 1. Textual Analysis
![Textual Analysis](/assets/cw1Assets/Context_Analysis.png)

## 1.1 Stakeholders
(differentiate between stakeholder and actor for multiple user types)
*(Priority order of project impact)*
| Priority |  Stakeholders                               |     POI      |
|:--------| :-------------------------------------------|:-------------|
|  Primary   | FloydsBank: Customers                     | - |
|  Primary   | FloydsBank                                | - |
|  Primary   | Development Company                       | Managed by Beve Stagley and Tammie Jycross  |
|  Secondary | Beve Stagley                              | Development Team Manager |
|  Secondary | Tammie Jycross                            | Design/Specifications Manager |
|  Secondary | Software Design Team                      | - |
|  Secondary | System Administrators                     | - |
|  Tertiary  | Customers partners / children             | - |

<i><b>Table 1.1</b></i>

### 1.1(a) Primary Stakeholders
|FloydsBank: Customer|
|:---|
|<b>Justification:</b> A customer has been identified as the most important stakeholder in this project. Our assessments are based on the severity of impact, with respect to each stakeholder; for any gain or loss to be made by any group or individual(s). Due to the financial nature of this application, to assist FloydsBank, banking customers in managing their finances 'monthly' (point of clarification IS0). To the customer and FloydsBank, It is of critical importance that any method which assists the user in identifying their remaining allowances, and fixed spending are correctly calculated and presented in such a way that is clearly displayed, in an easy-to-use manner, which meets the accessability needs of a wide demographic, from a UX perspective. Due to the nature of business, there is a reasonably wide demographic for this product and thus our team must consider the accessibility needs of the user, therefore, when prototyping it is essential that this consideration is kept in mind.    |

|FloydsBank|
|:---|
|<b>Justification:</b> FloydsBank has been identified as the second most important, to the Primary stakeholders as they have a financial and reputational interest in this project. The client has been deprioritised as the secondary stakeholder, in this case, as the consideration of impact to customers as a group, is significant, due to the potential quantity of customers interacting with Floydsbank's products. <i>This is a point for clarification</i>. Furthermore, the client FloydsBank has a large reputational stake in the project, such that any improperly implemented functionality, poor UX design, and not being integrated correctly with existing systems could present a security concern. All of these factors, if having a negative impact on the customer, are likely to be picked up by the media and the client and the development company could face negative reputational repercussions.  |


### 1.1(b) Secondary Stakeholders
|Beve Stagley|
|:---|
|<b>Justification:</b>  Beve has been identified as a secondary stakeholder. This reasoning lies in his role working for the software development company, working on the FloydsBank project. Although this stakeholder may not experience any immediate financial or reputational gain or loss, if the project is unsuccessful, this could result in losing his job, likewise with Tammie Jycross    |

|Tammie Jycross|
|:---|
|<b>Justification:</b>  Tammie has been identified as a secondary stakeholder. Although they may not experience reputational damage if the project is unsuccessful due to the specification phase not having started, they may experience financial loss, if unsuccessful|

### 1.1(c) Tertiary Stakeholders
|Family (Partner and or Children)|
|:---|
|<b>Justification:</b> Due to the higher-prioritisation of impact, to the customer, given the nature of the specialisation (banking) although the risk to the user is reduced by this project not directly managing their bank accounts, rather give useful features, to help the customer better understand their spending habits, there is a potential risk to dependents and partners of the customer, as the threat of loss or gain is related to the customer which can impact their quality of life and thus, those which are involved financially, with the individual   |

# <a name="actors">1.2 Actors</a>

| ID     |  Description                              |     POI      |
|:--------:|:-----------------------------------------|-------------:|
|  AC01   | Actor-TYP-1            | Point Of Interest |
|  AC02   | Actor-TYP-2             | --             |
|  AC03   | Actor-TYP-3              | --              |
|  AC05   | Actor-TYP-4                    | -- |

### Actor Justification
include information about multiple income streams

| (ACTOR NAME - i.e Nestle) (AC05)    |
|:-----------------------------------------|
| <b>Justification:</b> This actor has been inferred from ...  |

| Single-Account-Single-Customer (AC01)    |
|:-----------------------------------------|
| <b>Justification:</b> This actor is explicitly named in the brief. |


| Multi-Account-Single-Customer (AC02)    |
|:-----------------------------------------|
| <b>Justification:</b> This actor is inferred from the requirements brief. To be specific, considering the possible customer types, this party has split the implicitly defined "Multi-Account-User" into two inferred actors - Multi-Account-Single-Customer and Multi-Account-Multi-Customer. An example of a type of persona that might interact with this account is a customer that possesses a business account and a personal account. The user can manage multiple accounts. Repeated below   |


| Joint-Account (AC03)    |
|:-----------------------------------------|
| <b>Justification:</b> This actor is explicitly named in the brief.     |


| Multi-Account-Multi-Customer (AC04)    |
|:-----------------------------------------|
| <b>Justification:</b> This actor is inferred from the requirements brief. To be specific, considering the possible customer types, this party has split the implicitly defined "Multi-Account-User" into two inferred actors - Multi-Account-Single-Customer and Multi-Account-Multi-Customer. |


| FloydsBank API (AC05)                    |
|:-----------------------------------------|
| <b>Justification:</b> The brief does not identify whether the app payments and account balance information must be manually entered by the user, or whether this data is exchanged from internal bank records to the app. For now, this party assumes that the application will interface with an API. This assumption is based on wording within the brief "I guess in the app they could categorise a shop the first time it comes up in the app", with the operative point being "it comes up in the app". This indicates that some form of data exchange occurs with an external system. For this reason, actor AC05 will contribute to the high-level design. This decision can be justified if the assumption is incorrect as the fiscal and time cost of incorrectly defining this actor is minimal. |

<i><b>Table 1.2.1</b></i>

# 1.3 <a name="usecase">Use Cases</a>

<b>POI</b> gives issue ID to section ....... to validate the requirement

| Use Case  | Description | POI |
|:--------:|:-----------------------------------------|:---|
| UC01 |View Overview Spending (by category)          s|-|
| UC02 |Assign shop to a category on first purchase     |-|
| UC03 |View deductions from assigned categories      |-|
| UC04 |View allowances remaining, until payday       | Thresholds set by user |
| UC05 |Ability to set 'usual pay' amount and date    | <b>[IS07](#reqVal)</b> |
| UC06 |Ability to set aside (reserve) monies monthly 'Savers' AND 'Non-Savers'| - |
| UC07 |Option to add to total balance for customers with additional income streams | - |
| UC08 |Users can see spent totals for categories and types| (Types: <b><i>fixed</i></b>, <b><i>variable</i></b>),(Category: arbitrary)|
| UC09 |Multi-account-Multi-User ([AC02](#actors)) view expenditure total across all accounts |-|
| UC10 |Multi-account-Multi-User ([AC02](#actors)) view expenditure total for single account | <b>[IS05](#reqVal)</b> |
| UC11 |Joint-Account-Customer ([AC03](#actors)) viewable categories per person| <b>[IS01](#reqVal)</b> |
| UC12 |User can impose Category Types on categories: [<i>Fixed</i>](#gloss), [<i>Variable</i>](#gloss), [<i>Set-Aside</i>](#gloss), [<i>Spare</i>](#gloss) | [<b>IS09</b>](#reqVal) |
| UC13 |Alter category for a specific transaction, irrespective of existing shop category | - |

<i><b>Table 1.2.2</b></i>

#### General Use Cases Identified
- Users on a multi-account plan can view expenditures by each individual user or by all accounts.

###### Special Cases

(use cases with exceptions, such as the following)

The requirements brief specifies that "some customers say "[they keep their own separate logs]" to use the app to keep track of any purchases but may then choose to copy the payments in. In this case, it
could be preferable for the user to do this manually, e.g. if the log was done on pen and paper, or using the app's assistance, e.g. the app provides some kind of mechanism to 
shorten the information and condense it to what the user wants, or simply copy the information to separate files. However, it is not specified by the brief which direction the 
stakeholders want the app to take.

###### Inferred Use Cases
(not explicitly stated yet otherwise inferred)

- It is inferred that the app should be able to let users add payments manually, or otherwise perhaps add bank details or use the user's bank information in order to take the history of payments and transfer it straight to the logs.
- It is inferred that the system should provide categories or a way for the user to add their own custom categories to help sort their information.
- It is inferred that families or joint users can have a way to specify who has made each payment, or which card belongs to a user.
- It is inferred that users can customise their monthly allowances and if their pay is increased they can specify that, and change paydays.

## UML Use Case Diagram
From the contextual analysis we conducted on the brief provided, we identified a large number of use cases and actors - as seen in the tables above. However, the relationships between the use cases and the actors is not clear to see from looking at these tables. Therefore we decided the best course of action was to visually represent this in the form of a use case diagram.

We initally produced a use case diagram using six identified actors: 
1. Single-Account-Single-Customer (saver);
2. Single-Account-Single-Customer (non-saver);
3. Multi-Account-Single-Customer (saver);
4. Multi-Account-Single-Customer (non-saver);
5. Single-Account-Multi-User (saver);
6. Single-Account-Single Customer (with additional income streams)

However upon completion of this diagram, we came to the conclusion that having the actors specified as 'savers' and 'non-savers' was bloating the diagram unnecessarily and did not convey much additional information. The diagram needed more clarity: an improvement to the use case diagram was required. This new use case diagram omitted the detail of whether an actor was a 'saver' or a 'non-saver'. Additionally, actor 6. of the list above was removed, and a new actor 'FloydsBank API' was identified as an actor missed from the original contextual analysis. Finally, actor 5. was renamed to being 'joint-account'. This version of the use case diagram is seen below as is considered complete.

In the process of creating the use case diagram, we were able to identify that many of the use cases were shared between all of the actors, and several of these use cases extended the functionality of a common base use case. In the diagram, we represented this commonality by having of the actors linked to a 'central system' of use cases. The are the use cases that all the actors desire from the functionality of the completed application. Outside of this central system are identifiable 'specialist' use cases which are only linked to one actor. For example, only AC04 ('Multi-Account-Multi-Customer') requires use cases UC09 and UC10 (refer to tables above), as well as the use cases identified in the 'central system'. As a result, AC04 is linked to the central use cases, and seperately linked to UC09 and UC10.

The use cases featured are colour-coded as per the key described in the diagram, in order of importance to the functionality of the system.

![UML Use Case Diagram](/assets/cw1Assets/useCaseDiagram.png)

## UML Sequence Diagrams

#### IMPORTANT

Please click the dropdowns to view the diagrams

<details><summary> Login and Authentication </summary>

![Login and Authentication](assets/cw1Assets/diagrams/sequenceDiagrams/loginandauthenticationSD.png)

</details>

<details><summary> Categorisation </summary>

![Sequence Diagram (Categorisation)](assets/cw1Assets/diagrams/sequenceDiagrams/categorisationSD.png)

</details>

<details><summary> Spend </summary>

![Sequence Diagram (Spend)](assets/cw1Assets/diagrams/sequenceDiagrams/spendSD.png)

</details>

<hr>

Like all diagrams, sequence diagrams are a really easy way to show the communication of ideas as they are clear visuals hence the above diagrams will be a sure help to refer back to throughout the project. However, sequence diagrams specifically are a great way of showing the relationships between the user and the software and the software and the account API which we have defined as objects above. These interactions go further into presenting how payments will be categorised as we have drawn interactions between the user and categories/tags and between the account API and categories/tags.

Of course, the whole process of categorisation is a big feature of the application so has been given its own sequence diagram. Therefore, sequence diagrams can introduce abstraction into our workflow by highlighting important features such as categorisation by giving them an entire diagram but also by confining all the interactions of categorisation to this one diagram we hide unnecessary details from the important feature displayed in the other diagram. This is all by splitting the whole project down into these specific parts which are given in the multiple sequence diagrams above.

We will refer back to these diagrams, especially for testing the software. By creating the above sequence diagrams, we can check our application against the use cases used and how they behave as they are defined in their sequence diagrams to determine whether our application passes the criteria. If the criteria do not then pass, it will hopefully be clear to tell as to why as we will know at which interactions an error is occurring.

## UML Activity Diagram
Once again, as a team, we read through the brief a few more times to clearly identify which diagrams would be best suited for presenting the use cases and processes involved. The third paragraph of the requirements brief mentions an app feature where customers can "categorise a shop for the first time it comes up in the app". This feature is to be implemented so that customers can easily track their main spending categories.

We noticed that there would be a lot of decision points in this process, such as determining which category a purchase should be classified as, e.g. fixed, variable, unknown, etc. At this point, we came up with the idea of using a UML activity diagram. The final diagram needs to be able to explain all processes, decision points, wait points and parallel work that must be done to implement this use case. Such a diagram would help us to define this use case in more detail and break it down into smaller processes to better understand what we need to develop. Therefore, we concluded that an activity diagram would be best suited for explaining this use case.

Here is our final UML activity diagram for the “categorise a shop" use case (UC02):

![UML Activity Diagram](/assets/cw1Assets/activityDiagram.jpg)

# Personas

All user stories are contained within the persona cards, linked to below.
The personas for each actor, excluding the FloydsBank API is linked below.

#### IMPORTANT

Please click the dropdown to view the persona card.
<hr>
<details><summary>  Single-Account-Single-Customer (AC01) </summary>

![James Raymond](assets/cw1Assets/personas/JamesRaymond.png)
![KanaYamamoto](assets/cw1Assets/personas/KanaYamamoto.png)

</details>


<details><summary> Multi-Account-Single-Customer (AC02) </summary>

![RebekaChance](assets/cw1Assets/personas/RebekaChance.png)
![MarkKram](assets/cw1Assets/personas/MarkKram.png)

</details>

<details><summary>  Single-Account-Multi-Customer (Joint-Account) (AC03) </summary>

![MollyLichenstein](assets/cw1Assets/personas/MollyLichenstein.png)
![DavidKrim](assets/cw1Assets/personas/DavidKrim.png)

</details>

<details><summary>  Multi-Account-Multi-Customer (AC04) </summary>

![SallySmith](assets/cw1Assets/personas/SallySmith.png)
![Rachel](assets/cw1Assets/personas/RachelJensen.png.png)

</details>





# <a name="reqVal">4. Requirements Validation</a>
The following points need to be verified with the client, to obtain a better understanding of the requirements of the organisation and its actors. The following points should be investigated by interviewing the necessary parties.

<i><b>Impact Priority</b></i> is defined in the [Glossary](#gloss).


| ID | Issue |Impact| Method |
|:---:|:---|:---|:---|
|   IS01    |  For Joint-Account-Customers ([<b>AC03</b>](#actors)), the client specifies 'may want to' for [<b>UC11</b>](#usecase), clarify if this is a requirement to include?   |  Very High | Interview   |
|   IS02    |  Is this application intended for deployment as a web and or mobile application?                                                               |  High      |             |
|   IS03    |  What does FloydsBank consider confusing or irrelevant functionality?                                                                      |  High      | Interview   |
|   IS04    |  Does the application manage the customer's bank account directly, or interface with API, for Read-only access?                             |  High      |             |
|   IS05    |  What is FloydsBank's definition of the 'plan' of an account?                                                                                  |  Medium    | Interview   |
|   IS06    |  How many customers will the application serve?                                                                                            |  Medium    |             |
|   IS07    |  Frequency of cycles, for allowances to refresh, would customers like monthly by default with the option to adjust, or alternative?             |  Medium    |             |
|   IS08    |  Does FloydsBank have plans to administrate the system?                                                                               |  Low       |             |
|   IS09    |  What is the reasoning for the unknown category, is there something the client had in mind?                                                                               |  High       |   EXPLODE this issue  |
|   IS10    |  If the user does not specify a category type, should it default to a given one?  |   |
|   IS11    |  Description only mentions Single-Account-Single-Users, Joint-Account Users and Multiple-Account Users, but this doesn't consider the other implied actors mentioned in this document namely (AC02, AC04 and AC05). Whereby FloydsBank API and multi-account users have been split into two actors; Multi-Account-Single-Customer and Multi-Account-Multi-Customer (AC04). Could the client please confirm, if these are correct, in having assumed?  |  Very High      |             |

<i><b></i></b>

### Expansion

| IS01 |
|:---|
|Issue [<b>IS01</b>](#reqVal) is of priority <b>VERY HIGH</b>. The reasoning for this is that, if this becomes a desired feature of the application and incorrect architecture is developed, this could result in a large-scale redesign of the system, at worst, and <i><b>medium impact</b></i> for delay in delivery time at best. This could be extremely costly for the customer and push the project delivery time back substantially potentially causing reputational damage for this party and FloydsBank. |

| IS03 |
|:---|
|With respect to ID [<b>IS03</b>](#reqVal), the client has specified that they do not wish the user to see irrelevant or confusing functionality, it would be useful (before the specification is constructed) for Beve Stagley to interview the client and for each actor, what the client they considers to be irrelevant and or confusing functionality, to the user. Furthermore, It is of critical importance that Tammie Jycross (Design/Specifications Manager) goes through specifications of the system with the client, once an initial draft of specifications have been created, to validate this point, thus ensuring the client is happy with the functional and non-functional specifications imposed on the user. This should be documented, such that all team members may see, with clarity, what the clients expectations are with respect to [<b>IS03</b>](#reqVal) and client expectations are being met. |

| IS11 |
|:---|
|For this document, we have assumed that these actors also exist to be safe. This issue ([<b>IS01</b>](#reqVal)) has been marked as <b>VERY HIGH</b> since it affects the diagrams, the Use Case table and the actors. |

| Summary |
|:---|
| Although some of the points for requirements validation (IS** IDs) may seem small, certain areas have been highlight such that this party understands exactly what is expected by the client, with respect to product delivery. It is also crucial that internally, development stakeholders can see clearly what is expected of them. |

# Prototype
We designed some low-fidelity prototypes to demonstrate how the new app will look. These visualise how we plan to bring all the specifications together, by showing how the app will appear to the customers. Since these are low-fidelity prototypes, we are aiming to highlight only the main features, with the goal of gaining client acceptance. We want to make sure we implement all necessary features correctly.

See below for prototype screens.

<details><summary>Screen 1 (Home)</summary>

![Prototype screen 1](/assets/cw1Assets/prototype/screen1.jpg)

The main details which the customer would most likely want to see should be displayed on the home screen, as soon as the app is launched and after authentication. This includes a quick look into the total amount spent that day, that week and that month. From this, they can see what’s spent, as per the user requirements. The bar underneath shows the customer’s budget graphically, so they know how much money they have left each month, to see what is free to use. Customers will likely want to see this expenditure total (UC09 for multi-account, UC10 for single account), with respect to their remaining allowance (UC04).
</details>

<details><summary>Screen 2 (Spending)</summary>

![Prototype screen 2](/assets/cw1Assets/prototype/screen2.jpg)

The customer is able to see their spending in more detail by navigating to a ‘Spending’ tab, for example. One of the requirements is for users to be able to know how much they spend on different categories, such as how much goes to fun and casual spending. The user will be able to create these categories within the app and this screen will show their spending on such categories. The categories and amount spent on each should be the main focus here, so customers can see an overview of their spending, by category (UC01). 
</details>

<details><summary>Screen 3 (Spending: Detailed)</summary>

![Prototype screen 3](/assets/cw1Assets/prototype/screen3.jpg)

Customers should be able to track their spending in more detail, allowing them to see their deductions from categories (UC03), as well as see their spent totals for categories and types (UC08). A short message could tell the user how their overall spending is going, which can warn or reassure the customer, depending on the values in relation to their set budgets.
</details>

<details><summary>Screen 4 (Manage)</summary>

![Prototype screen 4](/assets/cw1Assets/prototype/screen4.jpg)

This shows some of the other app features available to the user, all accessible from a separate tab. From here, they will be able to navigate to other menus, where they will be able to change their budget, alter their spending categories (UC12) and manage the shops that the user has categorised (UC02).
</details>

<details><summary>Screen 5 (Change budget)</summary>

![Prototype screen 5](/assets/cw1Assets/prototype/screen5.jpg)

In the ‘Change Budget’ screen, the user needs to be able to set a budget for that month, which they will do by entering a value into the text field. From there, they will be able to adjust sliders to allocate a budget for each individual category.
</details>

# 5. <a name="gloss">Glossary</a>
|<b>Key</b>     |  Meaning|
|:--------:|:----------------------|
|  POI   | Point of information     |
|   UX   | User experience   |

| Impact Priority | Meaning
|:---|:---|
|  Very High Impact      |<i><b>Extreme</b></i> impact to project delivery time and or additional cost and or the reputational damage of multiple stakeholders          |
|  High Impact      |<i><b>Severe</b></i> to <i><b>Extreme</b></i> impact to project delivery time and or additional cost and or reputational damage to one stakeholder         |
|  Medium Impact    | <i><b>Moderate</b></i> to <b><i>Severe</i></b> impact to project delivery time and or additional cost to one stakeholder         |
|  Low Impact       | <i><b>Low</b></i> to <i><b>Moderate</b></i> impact to project delivery time and or additional cost to one stakeholder         |

| Type | Description|
|:---|:---|
|Fixed | A user-set fixed monthly outgoing which does not change (i.e. rent). This is immedisately deducted on 'payday'|
|Variable|A user-set monthly outgoing which may vary |
|Set-Aside| A user-set, pre-allocated amount, to be set-aside from total income every 'pay day' |
|Spare| Spare money determined by the user, for non-essentials, every 'payday', such as entertainment, clothes shopping etc|

| Sequence Diagram Frame Keys | Description|
|:---|:---|
| opt | This is an optional proccess that the user may interact with |
| alt | May be thought of as a conditional (if-else) statement where alt represents 'if' |
| else | Represents the latter condition within the conditional statement |

