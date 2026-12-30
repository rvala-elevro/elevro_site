import { founderProfile } from "./founder-profile";
import type { ResourceDetail } from "./resource-details";
import { firstNote } from "./resource-navigation";
import { serviceLinks } from "./service-catalog";

const slug = "mvp-launch-readiness";
const assets = `/resources/blogs/${slug}`;
const coverAlt =
  "An engineer and a product lead discuss a bicycle lock prototype beside a laptop showing 90% progress.";

export const mvpLaunchReadiness: ResourceDetail = {
  type: "blogs",
  slug,
  category: "Product Strategy & Architecture",
  title: "“It’s 90% Done.” Can We Launch the MVP on Monday?",
  excerpt:
    "It’s Friday afternoon. Your engineer says the MVP is 90% done. You have an email open to your first customer with the subject line “We’re ready for Monday.” Would you hit Send?",
  metaTitle: "“It’s 90% Done.” Is Your MVP Ready to Launch? | Elevro",
  metaDescription:
    "What do engineers mean by “90% done”? Explore five common updates, the questions to ask before funding an MVP and a fillable launch readiness worksheet.",
  keywords: [
    "MVP launch readiness",
    "minimum viable product",
    "MVP definition of done",
    "MVP scope and budget",
    "what engineers say and what they mean",
    "prototype vs pilot",
    "MVP acceptance criteria",
    "engineering status updates",
    "product launch checklist",
  ],
  articleSeo: {
    schemaType: "BlogPosting",
    section: "Product Strategy & Architecture",
    inLanguage: "en-US",
    organization: {
      name: "Elevro",
      url: "https://www.elevro.com/",
      logo: "/elevro-text-logo.svg",
    },
  },
  publishedAt: "30 December 2026",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  author: {
    name: founderProfile.name,
    role: `${founderProfile.role}, Elevro Solutions`,
    url: founderProfile.linkedin,
    linkedinUrl: founderProfile.linkedin,
    bio: [
      "Rahul Vala is the founder and CEO of Elevro Solutions. He brings over 14 years of experience in test automation, quality engineering and release engineering across connected devices, mobile apps and cloud platforms.",
    ],
  },
  readTime: "10 min read",
  showBreadcrumbs: true,
  relatedPostSlugs: [
    "why-release-engineering-matters",
    "protocol-automation-for-connected-devices",
    "continuous-testing-in-devops",
  ],
  heroImage: `${assets}/engineering-mvp-review.webp`,
  heroImageAlt: coverAlt,
  heroImageAspectRatio: "16 / 9",
  socialImage: {
    url: `${assets}/mvp-launch-readiness-1200x630.jpg`,
    width: 1200,
    height: 630,
    alt: coverAlt,
  },
  sections: [
    {
      type: "text",
      paragraphs: [
        "Imagine you’re piloting a bike rental service at a railway station. The station operator replies before you’ve even closed your laptop.",
        [{ text: "“Great. I’ll take both attendants off the morning shift.”", strong: true }],
        "Would you still send exactly the same email?",
        "You pull up the proposal. It says “self-service returns.” The engineering plan says “station staff to handle exceptions during the pilot.” Both lines have been there for six weeks.",
        "As an engineer, I want to give an accurate account of what we’ve built. As a founder, I want to know what I can put in writing. It’s easy to confuse the two when there are five minutes left in a meeting and everyone wants a date.",
        "Here are five perfectly honest things an engineer might say about this fictional pilot. The gap between what the engineer means and what the business hears is where a budget or a customer promise can go wrong.",
      ],
    },
    {
      type: "group",
      id: "ninety-percent-done",
      title: "“It’s 90% done.”",
      sections: [
        {
          type: "text",
          paragraphs: [
            "The team has closed nine of the ten items it planned for the minimum viable product (MVP). A commuter can register, find a bike, unlock it, ride it back and get a receipt. You saw the whole thing in yesterday’s demo.",
            "The last item on the board reads “Handle interrupted returns.”",
            "Now imagine you’re at the bike rack outside the station. Your train is due in three minutes. You tap End ride, hear the lock click and see a green light. Your phone still says Ride active. The timer ticks from 14:32 to 14:33.",
            [{ text: "Do you walk away? And if you do, are you still paying?", strong: true }],
          ],
        },
        {
          type: "image",
          src: `${assets}/bike-return-ride-active.webp`,
          alt: "A rental bike lock shows a green light while the phone still displays Ride active and a running timer.",
          caption: "The lock shows green. The timer is still running. Which one should the rider trust?",
          aspectRatio: "16 / 9",
        },
        {
          type: "text",
          paragraphs: [
            "That one remaining ticket needs an answer from the person who designed the lock, the app developer, the billing team and the operator who handles a disputed fare. They might settle it in an afternoon. They might find that the lock loses the only record of the return when it restarts.",
            "Nine out of ten is a fair count of finished tickets. It tells you very little about the time left, and even less about whether you can take those attendants off the shift.",
            [
              { text: "Ask the person giving the update, " },
              { text: "“Which unfinished item could change what I tell the customer today?”", strong: true },
            ],
          ],
        },
      ],
    },
    {
      type: "group",
      id: "works-in-testing",
      title: "“It works in testing.”",
      sections: [
        {
          type: "text",
          paragraphs: [
            "The test engineer can show you a passing result. On the office Wi-Fi, the bike locked, the server closed the ride, the phone displayed a receipt and the fare was correct.",
            "At the station, a rider’s phone loses its connection just after the server closes the ride and just before the confirmation reaches the app. The timer is still running on the screen. The server has already stopped the fare.",
            "Here’s the test I’d ask to watch. Let the server finish the return, interrupt its reply, then close and reopen the app on the oldest phone the pilot supports. Tap End ride again if the app still offers it. Now look at the rider’s screen, the operator’s record and the final charge together.",
            "There should be one completed trip and one correct fare. The app should recover the existing result. A second tap must never create a second charge. An engineer might describe that last property as idempotency. A commuter would call it getting billed once.",
            "Then try the harder case. What if the return never reached the server at all? The same running timer now means something different. Who can verify the return while the customer runs for the train?",
          ],
        },
        {
          type: "callout",
          label: "A more useful test update",
          text: "“If the confirmation gets lost, we’ve shown the rider can try again without paying twice. We still need to test a return that never reaches the server. Until then, we need an attendant who can close it for the rider.”",
        },
      ],
    },
    {
      type: "group",
      id: "small-change",
      title: "“Should be a small change.”",
      sections: [
        {
          type: "text",
          paragraphs: [
            "The product manager has a reasonable suggestion. “If the lock is green, can we just stop the timer?”",
            "You can almost hear the developer thinking through the screen change. There’s a timer on the page. There’s a signal from the lock. Stop one when you get the other.",
            "Then someone from finance asks, “Which time will appear on the receipt?”",
            "Say the lock closed at 8:42 and the server heard about it at 8:49. Who pays for those seven minutes? Can the lock tell you when it closed, which trip it belonged to and whether its clock was right? What happens if the phone sends the same event twice?",
            "You can change what the screen shows in isolation. The moment you promise the rider that the fare has stopped, you’ve made a pricing decision. Someone has to carry that decision through to the receipt and the support desk.",
            [
              { text: "Ask for two answers. ", strong: true },
              { text: "“Tell me now whether it looks feasible. Come back after you’ve traced it through billing with an estimate and anything we’d need to move out of this release.”" },
            ],
          ],
        },
      ],
    },
    {
      type: "group",
      id: "after-launch",
      title: "“We’ll add it after launch.”",
      sections: [
        {
          type: "text",
          paragraphs: [
            "The team proposes leaving automatic fare corrections out of the pilot. For twenty invited riders at one staffed station, that could be a good call. But “after launch” can sound like a delivery date to a customer even when nobody has approved the work.",
            "Ask the station manager to finish the sentence “Until then, every time this happens, I will…”",
            "She’ll need to identify the trip, verify the locked bike, record the return time, hold the disputed charge and get a confirmation to the rider. Does she have access to do that? Can anyone cover the desk while she walks out to the rack?",
            "If it takes six minutes to resolve one return and five people need help in the same morning rush, that’s half an hour of staff time. The fifth person in line has a train to catch, too.",
            "Put the workaround in the pilot budget. Give it an owner, count how often it happens and agree on the point at which you’ll fund the tool or stop expanding the pilot. A backlog entry on its own gives the station manager very little to work with.",
          ],
        },
        {
          type: "callout",
          label: "A question for the budget owner",
          text: "“If we defer this feature, whose working day changes on Monday, and have they agreed to it?”",
        },
      ],
    },
    {
      type: "group",
      id: "prototype-works",
      title: "“The prototype works.”",
      sections: [
        {
          type: "text",
          paragraphs: [
            "Think back to the first time the lock clicked in the workshop. Until that moment, the team didn’t know whether it could make the mechanism respond to the phone. That click was worth paying for.",
            "A week later, a prospective customer watches the same demo and asks for a price for fifty bikes. It’s tempting to multiply the cost of the prototype by fifty.",
            "Before you do, hand the next unit to someone who didn’t build it. Give them the installation instructions and the phone the station staff will actually use. Ask them to replace a faulty lock and return the bike to service. Watch for the moment they reach for the engineer.",
            "Maybe the engineer has been entering each lock’s serial number directly into a database. You’ve just discovered an installation step, a support dependency and an expense that never appeared in the demo.",
            [
              { text: "Before quoting for fifty units, ask, " },
              { text: "“What did we do by hand to make that work, and who will do it on the fiftieth bike?”", strong: true },
            ],
          ],
        },
      ],
    },
    {
      type: "group",
      id: "what-the-business-says",
      title: "What the engineer hears from the business",
      sections: [
        {
          type: "text",
          paragraphs: [
            "There’s a sentence I’d put on the other side of the table, too.",
            [{ text: "“We just need an MVP.”", strong: true }],
            "To the founder, that might mean, “We have one chance to show this customer we can run the station without attendants.” To the engineer, it might mean, “We can handle unusual returns manually while we learn whether people will use the bikes.”",
            "Both are defensible ways to spend money. They answer different questions.",
            "A staffed pilot can tell you whether commuters will pay for a ride and come back a second time. Track repeat paid rides and ask people who never came back what happened.",
            "If your business depends on removing the cost of a staffed desk, every quiet intervention by the team changes the result. Count how many rides finish correctly without help, how long exceptions take and how many fares need correction. A busy station can still be an expensive one to run.",
            [
              { text: "Try writing the decision before the feature list. ", strong: true },
              { text: "“At the end of this pilot, what do we want to know well enough to spend more money?”" },
            ],
          ],
        },
      ],
    },
    {
      type: "group",
      id: "software-example",
      title: "The same conversation happens in a software demo",
      sections: [
        {
          type: "text",
          paragraphs: [
            "Imagine selling a subscription platform to a company with 2,000 employees. Your team demonstrates a spreadsheet import. The customer’s HR lead asks, “So I can move everyone across before the offices open on Monday?”",
            "On Friday evening she uploads the real file. The system accepts 1,972 rows and rejects 28. She fixes the department name that caused all 28 errors, saves the spreadsheet and pauses. Should she upload the whole file again or cut out the rows that worked? Have 1,972 people already received an invitation?",
            "It’s the same moment as the commuter standing beside the bike. She’s about to take a perfectly ordinary action and can’t tell what it will cost her if she gets it wrong.",
            "A useful acceptance test starts with her corrected file. Let her repeat the import without a developer beside her. Check that she ends up with exactly 2,000 distinct accounts, that no one gets a second invitation and that she can explain the result to her manager.",
          ],
        },
      ],
    },
    {
      type: "group",
      id: "mvp-definition-of-done",
      title: "How to agree on “done” before you fund the MVP",
      sections: [
        {
          type: "text",
          paragraphs: [
            "Before the next estimate or proposal review, ask everyone to write down the first sentence of the launch email independently. Give them a minute. Then read the sentences aloud.",
            "“We’re ready to invite twenty commuters to a staffed trial” and “You can run the station without attendants” can sit behind exactly the same feature list. You want to find that out while both sentences are still editable.",
            [
              { text: "Use the " },
              { text: "fillable MVP launch worksheet (PDF)", href: `${assets}/mvp-launch-worksheet.pdf` },
              { text: " to record one decision together. Here’s what a completed version might look like for the bike pilot." },
            ],
          ],
        },
        {
          type: "bullets",
          checklist: true,
          items: [
            [
              { text: "Fund one staffed station for two weeks. ", strong: true },
              { text: "Invite 20 commuters to find out whether they’ll pay for a second ride." },
            ],
            [
              { text: "Let riders leave once an attendant verifies a locked return. ", strong: true },
              { text: "Time spent resolving a connection problem won’t increase the fare." },
            ],
            [
              { text: "Demonstrate three returns before opening. ", strong: true },
              { text: "The engineering and test leads show a normal return, a lost reply and a missing return record. They check the receipt and fare in each case." },
            ],
            [
              { text: "Rehearse the handoff. ", strong: true },
              { text: "The station lead verifies the bike and records the time. The billing lead resolves held fares before the shift ends." },
            ],
            [
              { text: "Budget for staff time. ", strong: true },
              { text: "Automated corrections and unattended stations stay outside this estimate. A second site needs a separate decision." },
            ],
            [
              { text: "Pause new rentals if a verified return keeps accruing charges or a retry bills twice. ", strong: true },
              { text: "The operator reopens rentals once the team fixes the problem and demonstrates the same return again." },
            ],
            [
              { text: "Review the case for self-service after two weeks. ", strong: true },
              { text: "The founder and operator look at repeat paid rides, staff minutes per return and fare corrections before deciding whether to fund a trial without attendants." },
            ],
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Agree on the threshold before you see the results. For this example, the operator might want at least 10 of the 20 invited commuters to pay for a second ride before considering another trial. That’s a decision about the next experiment. It would take more evidence to forecast demand across a city.",
            [
              { text: "If you’re comparing two proposals, send the same worksheet to both teams. One team may have priced the work up to the click of the lock. The other may have included the first disputed receipt. Ask both to mark what’s included, what your staff will do and which assumptions would change the estimate. That’s a useful starting point for " },
              { text: "MVP scoping and product architecture", href: serviceLinks.strategy.href },
              { text: "." },
            ],
          ],
        },
      ],
    },
    {
      type: "group",
      id: "friday-email",
      title: "The email I’d send on Friday",
      sections: [
        {
          type: "text",
          paragraphs: [
            "Suppose the team has verified all three returns with the station lead. The customer is still waiting for an answer. Here’s mine.",
          ],
        },
        {
          type: "callout",
          label: "Subject line · Monday’s staffed pilot",
          text: "“We’re ready to welcome the 20 invited riders on Monday. Please keep the morning attendants on shift. We’ve tested how they can confirm a return if the phone loses its connection, so riders can catch their train without paying for the delay. In two weeks, let’s review how many riders came back and how often your team had to step in before we agree on self-service.”",
        },
        {
          type: "text",
          paragraphs: [
            "If the customer replies, “But the whole reason we’re doing this is to remove the morning shift,” I’m glad we had that conversation on Friday. I’d be even happier if we’d had it before either of us signed the proposal.",
            [
              { text: "You can try this with your team before the next planning meeting. Take Elevro’s " },
              { text: "Product Launch Quiz", href: firstNote.href },
              { text: " separately. Compare the first decision where you disagreed and ask what each person thought they were protecting." },
            ],
            [
              { text: "The next time someone says “It’s 90% done,” tell them what you’re about to do with that answer. " },
              { text: "“I’m about to tell the customer they can take two people off Monday’s shift. Would you send that email?”", strong: true },
            ],
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How do I get a realistic launch date when engineering says the MVP is nearly done?",
      answer: "Ask which open item could move the date, who can resolve it and when they’ll have evidence. If the answer depends on a field test or a customer integration, agree on a date for that check and explain which launch options remain open until then.",
    },
    {
      question: "What’s the difference between a working prototype, an MVP and a pilot?",
      answer: "A prototype helps you explore a design or prove that something can work. An MVP is the smallest version that lets real users help you test a business assumption. A pilot is a limited rollout. You can run a pilot of your MVP with a specific group, location or time window.",
    },
    {
      question: "Can an MVP launch with unfinished features?",
      answer: "Yes, if users can complete the promised task and the team can handle failures within the agreed scope. A manual workaround can make sense when it has an owner and a budget. Count every intervention if it affects the assumption you’re testing.",
    },
    {
      question: "Who decides whether the MVP is ready?",
      answer: "Name one person who can approve, narrow or postpone the launch. Give that person the customer promise from product, the test results and remaining risks from engineering, and confirmation from operations that support is in place. Agree in advance on the conditions that require a pause.",
    },
  ],
};
