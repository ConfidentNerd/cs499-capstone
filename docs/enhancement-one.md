---
title: Enhancement One
nav_order: 3
---

# Enhancement One: Software Design and Engineering

- [Original Android app (CS 360)](https://github.com/ConfidentNerd/cs499-capstone/tree/main/original/WeightTracker)
- [Enhanced code (pull request #1)](https://github.com/ConfidentNerd/cs499-capstone/pull/1)
- [Current version of the web app](https://github.com/ConfidentNerd/cs499-capstone)

**Briefly describe the artifact. What is it? When was it created?**

The artifact is the Weight Tracker app I originally built in CS 360 which I took during the summer term this year. The original version was an Android app that I made inside Android Studio, written in Java. In the app, users could create an account, set a target weight they want to achieve, and then add, edit and delete weight entries to track their progress towards their goal. Once it is achieved they would get an SMS notification celebrating their achievement. Everything was stored in a SQLite database saved locally on the phone.

For this capstone project I decided to port the mobile app into a responsive web app, which is easily shareable, and add additional features which would improve user experience.

For this specific enhancement (software design and engineering), I focused on porting the mobile app into a full-stack web app. I decided to use TypeScript, Bun and Hono, as those are the technologies I use in my current position, but also because they offer great performance and because they essentially show that I can port the app into cutting edge technologies.

**Justify the inclusion of the artifact in your ePortfolio. Why did you select this item? What specific components of the artifact showcase your skills and abilities in software development? How was the artifact improved?**

I chose this app because I wanted to use it for all three categories, so that by the end of this capstone I have one impressive project on my GitHub portfolio, which is easily accessible (hence the web app). Being able to showcase all of these things in a portfolio item on GitHub is a great way to advance my career, as it gives employers something practical to look at instead of just reading a list of skills on a resume. Porting the app to the web also makes pushing updates a lot quicker and it's easier to deploy for employers to see, while an Android app published to the Play Store would require gathering beta testers and waiting for an official approval.

Specifically regarding design limitations, each screen in the original app handled everything on its own. For example, when a user added an entry, the same method read the input, saved it to the database, checked if the goal was reached and even sent the SMS.

The web app now has separation of responsibilities, built from different layers. Routes handle requests, there is validation for all user input, the calculations are separate methods and so on. This way each part can be tested and changed on its own, making the app maintainable and scalable. I then added a few automated tests.

There was also an opportunity to change and improve on certain things. For example, I replaced the SMS notification with an on-screen message that celebrates that the user reached their goal, but also prompts them to set up a new goal. I also added a "starting weight" field when users first sign up so that I'll have a start point for the progress bar.

**Did you meet the course outcomes you planned to meet with this enhancement in Module One? Do you have any updates to your outcome-coverage plans?**

Yes I believe I did. I planned to meet outcomes 3, 4 and 5 with this enhancement, and I believe I met all three. Outcome 3 through the layered design I described above, and outcome 4 through the tech stack, the automated tests and following industry standards such as the DRY principle (Don't Repeat Yourself), as well as KISS (Keep It Simple, Stupid) and YAGNI (You Aren't Gonna Need It) which I personally believe are great principles to follow.

For outcome 5, I took into account security from the start, instead of adding it at the very end of the development, by validating every input, protecting passwords and making sure users can only access their own data.

The only update to the original plan is that I ended up using Valibot instead of Zod for validation. I originally wanted to learn Zod, but realized that there is a lot of work to be done so I dropped that idea and went back to Valibot as I already had some experience using it from my work.

I think I can also include outcome 1 here, as I wrote comments throughout the code, and made sure to create a clear and organized README file (which currently is quite small, but I believe it will grow as things are added in future milestones). This supports outcome 1 as it creates a collaborative environment for future developers who might fork my project.

**Reflect on the process of enhancing and modifying the artifact. What did you learn as you were creating it and improving it? What challenges did you face?**

I think my biggest lesson from this milestone is how much easier it is to write code where each part has a single responsibility.

In the original mobile app, changing how the goal was checked, for example, meant editing the same method that saved data and even sent SMS messages.

After separating things, I could change and test one piece at a time without needing to sift through the rest of the logic or worrying about breaking something unrelated. Everything felt clean and I like that.

When it comes to the challenges, I think one of the main challenges here was that it took a bit more creativity than I originally expected. Many things didn't map one to one, for example Android activities don't really exist on the web, so I couldn't just translate the code line by line, but instead I needed to look at each feature and figure out how that would look on the web. The SMS feature is a perfect example, as there is no built-in SMS feature on a web app, and it wouldn't make sense anyway. Instead, I had the idea of showing a banner on the top which appears once the user hits their goal and celebrates it. I improved it further by showing a link to the goal page prompting them to set a new one.

Funny enough this actually fixed a bug from the mobile app, where the SMS would fire for each entry that crossed the target mark, but here the banner simply naturally stays, prompting the users to choose a new goal, which felt very natural when testing the app.

After going over the milestone feedback to keep expanding integration and security testing, I added a test that makes sure an older database gets upgraded with the new constraints.

Overall I had fun with this milestone and I'm looking forward to the next one!
