---
title: Professional Self-Assessment
nav_order: 1
---

# Professional Self-Assessment

## Introduction

I started studying CS at the Open University of Israel back in October 2022, but I transferred to SNHU about a year ago with almost 90 credits. This course is my last term here at SNHU and I'm extremely excited to finally be finishing this degree. This was a long journey and it feels great to be right at the finish line.

Before that I pursued a career as a Udemy instructor and content creator, and I managed to achieve some of my goals, becoming a best seller & top rated instructor within the first aid niche. This taught me that I love to create things and give value to people. Since then I've pivoted into software engineering, and I found a part-time job as a full-stack developer at a local university in my city. So far I'm enjoying the field and I'm planning on becoming a full-time full-stack developer.

I used to think that a career is something that you pick once and stick with. I've learned since then that the way things work is actually the opposite. You learn to love the thing that you become good at, and the best way to find a career you like is simply by guessing what you'll like, trying it out, and pivoting if it doesn't work out. That's actually how I got here. Before signing up to university I tried to study by myself, doing a Udemy course to learn web development and working with Git, and the Harvard CS50 course, which taught me C and basic Python. I've also considered an advanced degree like Georgia Tech's OMSCS program, but at this point in time I prefer to focus on my job and moving to a full-time role, and if I have free time I hope to use it to build interesting products. As I've learned, that's what I enjoy most, to build things.

Overall I find this degree to have been quite a journey, with some late night crunching, but most of all it taught me a lot. Before this program I didn't know as much about security or writing clean, scalable and maintainable code, and I've gained quite a bit of hands-on practice. I feel like a more well-rounded developer now.

Building this ePortfolio has also helped me showcase my strengths. I think an ePortfolio is one of the best tools to show our skills, especially in an industry that values skills and results over certificates like the software engineering industry. While I don't have years of experience I can write about as a junior developer, I can definitely leverage my portfolio to show what I can do instead of just listing it on my resume. It's a good opportunity to "show, not tell".

## Collaborating in a Team Environment

As someone already working part-time as a dev, and also working on side projects with friends, I've been through many rounds of code review, and I did some reviewing myself. I can confidently say that while a code review isn't a bulletproof method to ensure there are never any issues present, it's a highly effective way to both significantly improve the quality of the code, as well as to teach and learn. Personally my code improved a lot from receiving reviews. I learned to write in a cleaner and more readable way than I wrote before.

I believe a review should happen as soon as a developer has finished writing a small feature, when the changes are still relatively small and the code is still fresh in their mind, which is why I use GitHub pull requests on my side projects. I followed the same process in this capstone, working inside a branch for each enhancement and merging it into main once it was finished, so that the history clearly shows what changed and why. I also aim to write readable code that is self-documenting, with comments where needed and a clear README file, so that other developers could build on top of my projects.

I think that code reviews can often be intimidating, but if they are meant to be teaching moments, and not an opportunity for judgement, then they can become a fun exercise that makes everyone better as a result.

## Communicating with Stakeholders

As a Udemy instructor I gained quite a bit of experience writing scripts and outlines and explaining topics to people who have no background in them. I bring that into my development work as well. For example, in my code review video I used simple and clear language as if I'm presenting to my team, while being technical where it matters, and I tried to write my narratives and this assessment in a way that makes sense to anyone reading it, not just other developers.

I think that another good example of where I had to use my communication skills was in CS 300 where I had to recommend which data structure we should use for a course planning program. I evaluated the run time and memory of a vector, a hash table and a binary search tree, made sure to explain the advantages and disadvantages of each one, and ended up recommending a binary search tree, for that use case. I explained how the trade-offs would include sacrificing a bit of extra overhead per element, as well as a longer initial load time, to have quicker operations later on, and I believed these trade-offs were worth it in that case because the initial load time and memory wasn't as important as the speed for each lookup. I think a big part of communicating with stakeholders is laying out the trade-offs clearly, and in simple terms which are easy to understand, so whoever makes the decision can make an informed one.

## Data Structures and Algorithms

Understanding time and space complexity, Big O notation, and how different data structures and algorithms are implemented is fundamental knowledge for both building scalable software and making the right choices during development, and as a junior developer, for getting through job interviews. Outside of this capstone I implemented data structures and algorithms in C from scratch, and I link to that repository directly from my resume.

In this capstone I analyzed the time complexity of my code and replaced it with more efficient solutions, while explaining the trade-offs (since there's almost always a trade-off). My biggest takeaway was that the time complexity of a single function isn't the entire picture, and that it's important to look at how it fits into the rest of the app.

## Software Engineering and Databases

I'm already working as a part-time full-stack developer, and the TypeScript, Bun and Hono stack I used in this capstone is what I use in my current position. Building client-server web applications includes a lot of moving parts, from a client-facing website, to storing information in a database, to having user authentication and handling CORS. Full-stack development bundles a lot of different skills together, and I felt this was one of the more relevant skills to learn when it comes to modern development within the industry.

Testing is a big part of that. I learned to write JUnit unit tests in CS 320, which is crucial to save on development time later on, and ensure that issues are less likely (while understanding that they're inevitable and how to deal with them when they come). I also try to follow principles such as DRY (Don't Repeat Yourself), KISS (Keep It Simple, Stupid) and YAGNI (You Aren't Gonna Need It), which I personally believe are great principles to follow.

At work honestly I also heavily use AI coding agents like Claude Code, as it lets me focus more on the architecture and the decisions while it handles a lot of the repetitive parts. I also feel like there's no real choice nowadays, as it is expected of you due to the productivity gains it provides. I still review what it writes since at the end of the day I'm the one responsible for the code I commit. Personally I believe that being able to guide and review an agent well is quickly becoming a core skill for a software developer, and this is something I plan on getting better at as I progress through my career.

When it comes to working with databases, I believe that CS 340 is where I got a lot of hands-on practice. I worked with MongoDB directly in the mongo shell, where I imported datasets and ran queries and updates. I also created a simple index and a compound index and used the explain function to see how my queries actually run, and created users in the admin database to control who can access the data. I think in hindsight this played a role in why adding an index on each user's entries in this capstone felt natural to me.

## Security

In CS 305 I learned to constantly make sure that the data for every single endpoint is validated before use, and since then I try to take security into account from the very start, instead of adding it at the very end of development. Outside of the code itself, I always make sure to keep secrets in environment files that Git ignores, and to only publish code that I can stand behind. I also keep in mind intellectual property. This is something I learned to think about due to my job, where some of my best work is sitting in a private repo, and as much as I would like to show it on my GitHub to future employers, that code belongs to the university I work at.

One of my biggest security takeaways from this capstone is that some things that are fine on a phone are definitely not fine on a server. On a phone only one person could ever reach the database, but on a web app every request comes from the internet, and can come from anyone, so there is a lot more risk involved.

## How the Artifacts Fit Together

The artifact in this ePortfolio is the Weight Tracker app I originally built in CS 360. The original version was an Android app written in Java, where users could create an account, set a target weight, and then add, edit and delete weight entries to track their progress towards their goal, all stored in a SQLite database saved locally on the phone. I chose to use it for all three categories so that by the end of this capstone I have one impressive project on my GitHub portfolio, which is easily accessible (hence the web app). Each enhancement builds on the one before it:

- **Software Design and Engineering:** I ported the mobile app into a responsive full-stack web app using TypeScript, Bun and Hono. The web app has separation of responsibilities, where routes handle requests, all user input is validated, and the calculations are separate methods, so each part can be tested and changed on its own. I also replaced the SMS notification with an on-screen banner that celebrates the user reaching their goal and prompts them to set a new one, which also fixed a bug from the original app.

- **Algorithms and Data Structures:** I added a 7-day moving average using a sliding window that runs in O(n) instead of O(n\*k), binary search to find the last 4 weeks of entries in O(log n), a trend based on linear regression, and a projected goal date that handles edge cases like flat trends and movement away from the target. With 100,000 entries, the sliding window took around 2 ms compared to around 5 ms for the naive version.

- **Databases:** I redesigned the database for a multi-user web app with security and performance in mind. Passwords are hashed, every query uses prepared statements, usernames are unique, foreign keys connect each user to their sessions, entries and goals, an index speeds up loading a user's entries, logging out now deletes the session from the database immediately, and versioned migrations make sure older databases get the new constraints too.

The app is backed by 28 automated tests, including tests that make sure passwords are hashed, that a user can't edit or delete another user's entries, and that logging out really ends the session. Together, these enhancements turn a single-user Android app into one well-rounded web app. The code review video shows where the project started, and the narratives that follow explain what I did, why I did it, and what I learned along the way.

Before deploying the app for employers to try out, I plan to keep expanding the integration and security tests, so that the project stays polished and up to standards.
