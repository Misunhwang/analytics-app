require("dotenv").config();
const { connectDB } = require("./db");

const Post = require("./models/Post");

async function run() {
  await connectDB(process.env.MONGODB_URI);

  await Post.deleteMany({});

  const posts = [
    // Analytics
    {
      category: "Analytics",
      title: "12 signs of a good advertising post on a social network",
      postImage: "block-17-img-1.jpg",
      content:
        "Let's remember the main differences between publications on social networks. High competition means small details matter: a clear hook, a single message, and a strong call-to-action. In this post we review practical checks you can apply before publishing, including headline clarity, audience match, and visual hierarchy. We also cover how to validate results with simple metrics after launch and how to iterate without rewriting everything from scratch.",
    },
    {
      category: "Analytics",
      title: "How to retain a customer: an overview of the basic rules",
      postImage: "block-17-img-2.jpg",
      content:
        "Companies often fail to retain old customers because they are less attractive than competitors. Retention improves when onboarding is simple, value is delivered early, and communication is consistent. This article summarises the basic rules: reduce friction, offer timely help, measure churn reasons, and build a feedback loop. We also outline how to prioritise retention actions when time is limited.",
    },
    {
      category: "Analytics",
      title: "Product and marketing analytics guide",
      postImage: "block-18-img-2.jpg",
      content:
        "Product analytics explores data about user behaviour in real time. Track audience growth, activation, and drop-off points to identify where users struggle. This guide walks through a minimal analytics setup: define a small set of events, decide success metrics, and build a weekly review routine. We also explain how to avoid vanity metrics and focus on measures that support decisions.",
    },
    {
      category: "Analytics",
      title:
        "How to build interactive reports that stakeholders will actually use",
      postImage: "block-18-img-3.jpg",
      content:
        "Interactive reports help teams move from numbers to action. The key is to design reports around questions: What changed? Why did it change? What should we do next? In this post we show a simple structure for interactive dashboards—filters, trends, and summary insights—and how to keep charts readable. We also discuss common mistakes such as overloading a single view with too many metrics.",
    },

    // Marketing
    {
      category: "Marketing",
      title: "12 signs of a good advertising post on a social network",
      postImage: "block-18-img-4.jpg",
      content:
        "A strong advertising post is a combination of message, placement, and timing. If your post has multiple goals, it will likely underperform. This post highlights a checklist for marketing teams: write one clear promise, use a single visual focus, and match the tone to the target audience. You will also learn how to test variations quickly without rebuilding the whole campaign.",
    },
    {
      category: "Marketing",
      title: "How to retain a customer: an overview of the basic rules",
      postImage: "block-24-img-1.png",
      content:
        "Retention marketing is not only about discounts. It is about maintaining trust and reducing reasons to leave. We cover practical tactics such as proactive support, educational content, and re-engagement sequences. You will also find a simple way to segment customers so that your messages feel relevant rather than generic.",
    },

    // Product
    {
      category: "Product",
      title: "Product and marketing analytics guide",
      postImage: "block-24-img-2.png",
      content:
        "To build a better product, you need a shared understanding of how people use it. Start with a small set of key flows and measure completion. This article explains how to connect product changes to outcomes: choose one primary metric, collect clean signals, and review results weekly. You will also see examples of how to turn findings into a short backlog of improvements.",
    },
    {
      category: "Product",
      title:
        "How to plan product improvements using only the data you already have",
      postImage: "block-25-img-1.jpg",
      content:
        "Teams often believe they need more tools before improving the product. In reality, you can learn a lot from existing data: support tickets, basic usage logs, and user feedback. This post describes a minimal planning method: group issues by theme, estimate impact, and pick a small number of changes for the next iteration. The focus is speed and clarity, not perfection.",
    },

    // Metrics
    {
      category: "Metrics",
      title:
        "Metrics that matter: build a minimal KPI set for weekly reporting",
      postImage: "block-25-img-2.jpg",
      content:
        "A good KPI set helps you decide, not just describe. This post shows how to select a small number of metrics that reflect growth, engagement, and retention. We explain why too many KPIs slow teams down and how to define metrics so they remain consistent over time. You will also learn a simple template for weekly reporting that encourages action.",
    },
    {
      category: "Metrics",
      title: "How to avoid vanity metrics and report outcomes with confidence",
      postImage: "block-25-img-3.jpg",
      content:
        "Vanity metrics look impressive but do not help you improve. Examples include raw page views without context or follower counts without engagement. In this article we provide a quick decision rule: if a metric does not change your next action, it is not a priority. We also explain how to pair leading and lagging indicators for a more balanced view.",
    },
  ];

  const inserted = await Post.insertMany(posts);

  console.log(`Insert complete. Inserted posts: ${inserted.length}`);
  process.exit(0);
}

run().catch((e) => {
  console.error("Seed failed:", e);
  process.exit(1);
});
