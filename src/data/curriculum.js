export const curriculum = [
    {
        id: 1,
        title: "Week 1: Foundations",
        days: [
            {
                id: "w1d1",
                day: "Monday",
                theme: "Belonging",
                videoUrl: "", // Placeholder
                greetingOptions: [
                    "High five a neighbor and say 'I'm glad you're here!'",
                    "Share a smile with someone across the room."
                ],
                message: "You belong in this classroom.",
                questions: [
                    "Where do you feel most confident?",
                    "How can we make everyone feel welcome?"
                ],
                activity: {
                    title: "Friendship Web",
                    description: "Stand in a circle and toss a yarn ball to someone while saying their name."
                },
                teacherGuide: {
                    objective: "Foster a sense of belonging and safety in the classroom.",
                    prompts: [
                        "Why is it important to know everyone's name?",
                        "How does body language show we are listening?"
                    ],
                    tip: "Use a soft, welcoming tone. Model the greeting first with a student."
                },
                familyMessage: "Today we talked about Belonging. Ask your child: 'Where do you feel most comfortable at school?'"
            },
            {
                id: "w1d2",
                day: "Tuesday",
                theme: "Growth",
                videoUrl: "", // Placeholder
                greetingOptions: [
                    "Elbow bump your partner.",
                    "Say 'Good Morning' in a different language."
                ],
                message: "Your brain grows when you struggle.",
                questions: [
                    "When did something feel hard but you figured it out?",
                    "How do you feel when you make a mistake?"
                ],
                activity: {
                    title: "Growth Mindset Sort",
                    description: "Sort statements into 'Fixed Mindset' and 'Growth Mindset' piles."
                },
                teacherGuide: {
                    objective: "Distinguish between struggle as failure vs. struggle as growth.",
                    prompts: [
                        "Does getting something wrong mean you aren't smart?",
                        "What can you say instead of 'I can't do this'?"
                    ],
                    tip: "Validate frustration. Share a personal story of when you struggled."
                },
                familyMessage: "We learned that struggle grows our brain. Ask your child: 'What was something hard you did today?'"
            },
            {
                id: "w1d3",
                day: "Wednesday",
                theme: "Identity",
                videoUrl: "",
                greetingOptions: ["Say 'Good Morning' with a wave."],
                message: "You are becoming someone who thinks deeply.",
                questions: ["What kind of learner do you want to be?"],
                activity: { title: "Identity Map", description: "Draw a map of your interests and values." },
                teacherGuide: {
                    objective: "Encourage students to explore and articulate their self-perception.",
                    prompts: ["What makes you unique?", "How do your interests shape who you are?"],
                    tip: "Allow for drawing/creative expression. No judgment on artistic ability."
                },
                familyMessage: "We discussed Identity today. Ask your child: 'What is one thing that makes you unique?'"
            },
            {
                id: "w1d4",
                day: "Thursday",
                theme: "Courage",
                videoUrl: "",
                greetingOptions: ["Say 'Good Morning' with a smile."],
                message: "Trying again is strength.",
                questions: ["Share a time you were brave."],
                activity: { title: "Courage Badge", description: "Design a badge for a time you were brave." },
                teacherGuide: {
                    objective: "Redefine courage as persistence and vulnerability.",
                    prompts: ["Is asking for help brave?", "Can you be brave and scared at the same time?"],
                    tip: "Highlight small acts of bravery (raising hand, admitting a mistake)."
                },
                familyMessage: "Today's theme was Courage. Ask your child: 'When did you have to be brave this week?'"
            },
            {
                id: "w1d5",
                day: "Friday",
                theme: "Reflection",
                videoUrl: "",
                greetingOptions: ["High five Friday!"],
                message: "What did you learn about yourself this week?",
                questions: ["What is one thing you are proud of?"],
                activity: { title: "Weekly Reflection", description: "Write one sentence about your week." },
                teacherGuide: {
                    objective: "Consolidate weekly learning and celebrate progress.",
                    prompts: ["What will you do differently next week?", "Who helped you this week?"],
                    tip: "End the week on a positive note. Celebrate effort over achievement."
                },
                familyMessage: "We reflected on our week. Ask your child: 'What is one thing you learned about yourself this week?'"
            }
        ]
    },
    // Placeholders
    ...Array.from({ length: 39 }, (_, i) => ({
        id: i + 2,
        title: `Week ${i + 2}: Upcoming Theme`,
        days: []
    }))
];
