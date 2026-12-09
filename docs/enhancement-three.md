---
title: Enhancement Three
nav_order: 5
---

# Enhancement Three: Databases

- [Original Android app (CS 360)](https://github.com/ConfidentNerd/cs499-capstone/tree/main/original/WeightTracker)
- [Enhanced code (pull request #3)](https://github.com/ConfidentNerd/cs499-capstone/pull/3)
- [Current version of the web app](https://github.com/ConfidentNerd/cs499-capstone)

**Briefly describe the artifact. What is it? When was it created?**

The artifact is the Weight Tracker app I originally built in CS 360 which I took during the summer term this year. The original version was an Android app that I made inside Android Studio, written in Java. In the app, users could create an account, set a target weight they want to achieve, and then add, edit and delete weight entries to track their progress towards their goal. In Milestone Two I ported the mobile app into a responsive web app using TypeScript, Bun and Hono, and in Milestone Three I added a moving average, a trend and a projected goal date.

For this specific enhancement, I focused on redesigning the database for a multi-user web app with security and performance in mind.

**Justify the inclusion of the artifact in your ePortfolio. Why did you select this item? What specific components of the artifact showcase your skills and abilities in databases? How was the artifact improved?**

I chose this app because I wanted to use it for all three categories, so that by the end of this capstone I have one impressive project on my GitHub portfolio, which is easily accessible (hence the web app). Regarding databases, the original Android app stored its data in a local SQLite database with three tables for users, entries and goals, directly on the user's phone. However, moving to a web app means that the same database is shared by multiple users online. This made it a great opportunity in my eyes to redesign it with security and performance in mind.

To be fair, the overall changes for this milestone were relatively small, as some of the redesign was already a part of the port in Milestone Two, since I tried to take security into account from the very start. However, looking at the code, I feel that the security work from the port was critical. Passwords are hashed instead of stored as plain text, every query uses prepared statements to protect against SQL injection, and each entry stores a full timestamp, which allows for multiple (and hassle free!) entries per day. On top of that, every query only works on the logged-in user's data, since the user ID comes from the logged-in session and not from the request.

In this milestone I essentially finished the redesign. Usernames are now unique and required, and I used foreign keys to connect each user to their sessions, entries and goals. Weights also have to be positive numbers. The sign up code still checks if a username is taken so the user gets a clear error message, but now the database itself makes sure there are no duplicates.

To maintain performance I added an index on each user's entries sorted by timestamp, which saves time sifting through irrelevant information when the dashboard loads a user's entries. I also fixed logging out, which only cleared the cookie before, so the session stayed valid in the database for some time. Now logging out deletes the session from the database immediately. I then added a test that checks if the database rejects a duplicate username, and extended the logout test to check that the old session no longer works.

**Did you meet the course outcomes you planned to meet with this enhancement in Module One? Do you have any updates to your outcome-coverage plans?**

I believe I did. I planned to meet outcomes 3, 4 and 5 with this enhancement, and I believe I met all three. Outcome 5 by taking security measures like hashing passwords, preventing SQL injection, making sure users can only access their own data and making sure a session ends when the user logs out. Outcome 4 by using industry standard practices like constraints, foreign keys and indexes. And outcome 3 through the design choices I had to consider by moving from a local single-user database to a shared one, while considering the trade-offs (since there's almost always a trade-off). For example, the index makes saving an entry slightly slower and takes a bit more space, but the app reads entries a lot more often than it writes them, so I concluded that this trade-off is worth it.

I don't have any updates to my outcome-coverage plans.

**Reflect on the process of enhancing and modifying the artifact. What did you learn as you were creating it and improving it? What challenges did you face?**

One of my biggest takeaways from this milestone is that some things that are fine on a phone are definitely not fine on a server. A good example of this is passwords and sessions, where on the phone only one person could ever reach the database, so plain text passwords or a logout that doesn't really end the session didn't matter much. On a web app every request comes from the internet, and can come from anyone, so there is a lot more risk involved.

When it comes to challenges, I think the main one was a few SQLite details I had to Google. For example, I didn't remember that foreign keys are turned off by default in SQLite, so adding them to the tables did nothing until I turned them on when the database launches.

After this milestone I still had some work to do before submitting the project. I improved the README.md file, wrote a professional self-assessment to improve the communication and collaboration outcomes, and updated the GitHub pages. I might also deploy the project for employers to be able to try it out and actively play around with it. This might happen after the end of the course though, depending on how much workload I'll have.

After going over the milestone feedback I added versioned database migrations so now older databases get upgraded too. Since SQLite can't add constraints to an existing table, the migration first rebuilds each table and then copies the data over. The feedback also mentioned that plain text passwords are risky even in local apps, which I agree with, and that's the reason why I made sure the web app hashes them.

Overall this milestone felt like a good reminder of SQLite and databases and it was really fun to work on and feel how the project slowly became more complete. I'm looking forward to polishing and submitting the final project!
