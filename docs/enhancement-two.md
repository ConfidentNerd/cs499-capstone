---
title: Enhancement Two
nav_order: 4
---

# Enhancement Two: Algorithms and Data Structures

- [Original Android app (CS 360)](https://github.com/ConfidentNerd/cs499-capstone/tree/main/original/WeightTracker)
- [Enhanced code (pull request #2)](https://github.com/ConfidentNerd/cs499-capstone/pull/2)
- [Current version of the web app](https://github.com/ConfidentNerd/cs499-capstone)

**Briefly describe the artifact. What is it? When was it created?**

The artifact is the Weight Tracker app I originally built in CS 360 which I took during the summer term this year. The original version was an Android app that I made inside Android Studio, written in Java. In the app, users could create an account, set a target weight they want to achieve, and then add, edit and delete weight entries to track their progress towards their goal. In Milestone Two I ported the mobile app into a responsive web app using TypeScript, Bun and Hono.

For this specific enhancement (algorithms and data structures), I focused on expanding the app with algorithms that give users even more insight, such as showing averages and trends.

**Justify the inclusion of the artifact in your ePortfolio. Why did you select this item? What specific components of the artifact showcase your skills and abilities in algorithms and data structure? How was the artifact improved?**

I chose this app because I wanted to use it for all three categories, so that by the end of this capstone I have one impressive project on my GitHub portfolio, which is easily accessible (hence the web app). The original Android app focuses on logging weight entries and showing progress (in a progress bar) towards the target weight, but since all of the data is a series of weights over time, we can expand the app with algorithms that give users even more insight.

I added a few new features to the web app that improve the user's experience. The first one is a 7-day moving average per entry. Weight tends to move around a bit throughout the day, since we're eating food, losing water and so on, so checking yesterday and today might show a big difference even though in reality we didn't lose any fat. To combat this I added a 7-day moving average. To make this efficient, instead of recalculating each average from scratch, which takes O(n\*k), where n represents the total number of entries and k is the number that fall within the window, I used a sliding window with two pointers that calculates all of them in a single pass, which is O(n) since every entry enters and leaves the window only once.

The second one is a trend. While the moving average essentially shows users their real weight without daily fluctuations, the trend shows how much weight they're losing or gaining per week, and what they could expect if they keep up the same behavior. To make the trend relevant it only includes entries from the last 4 weeks. Since users can add multiple entries a day, and might miss a few days, I used binary search (since the entries are already sorted by time) to find where those 4 weeks start in O(log n) instead of O(n). For the trend itself I used linear regression instead of just comparing the first and last entry, so one weird reading won't mess up the whole result.

The third one is a projected goal date. We already have the trend, so it's a simple calculation but a really cool feature for the user. If the trend is away from the goal the app simply won't show a date.

The trend and the projected date are shown under the progress bar, and the moving average has its own column in the entries table. I then added a few automated tests for these new functions, including edge cases such as multiple entries per day and trends that move away from the target.

**Did you meet the course outcomes you planned to meet with this enhancement in Module One? Do you have any updates to your outcome-coverage plans?**

Yes I believe I did. I planned to meet outcomes 3 and 4 with this enhancement, and I believe I met both. Outcome 3 by analyzing time complexity and implementing optimized and efficient solutions, while considering the trade-offs (since there's almost always a trade-off). For example, the sliding window and the binary search only work because the entries are sorted by time. And outcome 4, since these techniques are used to deliver actual, tangible value for users by implementing innovative ideas.

I don't have any updates to my outcome-coverage plans.

**Reflect on the process of enhancing and modifying the artifact. What did you learn as you were creating it and improving it? What challenges did you face?**

I think my biggest takeaway from this milestone is that the time complexity of a single function isn't the entire picture.

The binary search is O(log n), but the dashboard already loads every entry from the database and goes through all of them for the moving average anyway, so the page is O(n) either way. I still think binary search was a good choice overall since it still makes the app slightly faster and it's a nice optimization to do since the data is sorted regardless.

When it comes to challenges, I think the main one was handling edge cases. With only a few entries close together the trend didn't make any sense, for example a difference of just one kg between two entries an hour apart turns into a trend of over a hundred kg a week.

This led me to decide to only show the trend once there's at least a week of data, and until then the user sees a message asking them to keep logging. The projected date had a similar situation, if the trend is exactly flat it would mean dividing by zero, and if the user is moving away from their goal a date wouldn't even be possible, so I solved both of these cases by simply hiding the projected date in those cases. I think that it's quite a clean solution.

After going over the milestone feedback, I added a small benchmark that compares a naive moving average with my sliding window. Looking at the results with 1,000 entries there was barely any difference, but with 100,000 entries the sliding window took around 2 ms compared to around 5 ms for the naive version. This essentially goes back to my point that the time complexity mostly starts to matter once there's a lot of data.

Overall it was fun to focus on optimizing the efficiency of my ideas. I had fun with this milestone as well and I'm looking forward to the last one!
