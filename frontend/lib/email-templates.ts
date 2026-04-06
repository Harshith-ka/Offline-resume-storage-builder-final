export type EmailTemplate = {
    id: string;
    category: 'Internship' | 'Job' | 'Networking' | 'Company' | 'Follow-up' | 'Negotiation';
    title: string;
    subject: string;
    body: string; // Contains placeholders like {Name}, {Company}
    tags: string[];
};

export const emailTemplates: EmailTemplate[] = [
    // --- INTERNSHIP ---
    {
        id: 'internship-cold-1',
        category: 'Internship',
        title: 'Cold Internship Request (Formal)',
        subject: 'Internship Application: {Name} - {Role}',
        body: `Dear Hiring Manager,

I am writing to express my strong interest in the {Role} internship position at {Company}. As a final year student at {College} pursuing {Degree}, I have closely followed {Company}'s work in {Industry/Topic} and would love the opportunity to contribute to your team.

During my studies, I have developed a strong foundation in {Skills}. I recently worked on a project where I {Achievement/Project}, which I believe aligns well with the work done at {Company}.

I have attached my resume for your review. I would welcome the opportunity to discuss how my skills and enthusiasm could benefit your team.

Thank you for your time and consideration.

Sincerely,
{Name}
{Phone}
{Portfolio}`,
        tags: ['Formal', 'Cold Email'],
    },
    {
        id: 'internship-referral-1',
        category: 'Internship',
        title: 'Internship Referral Request',
        subject: 'Internship Inquiry - {Name}',
        body: `Hi {Recipient Name},

I hope you’re having a great week.

My name is {Name}, and I’m a student at {College}. I’ve been following your work at {Company} for a while and am really impressed by {Specific Achievement/Project}.

I noticed an open intern role for {Role} and was wondering if you might be open to sharing some advice on what the team looks for in candidates? I have experience in {Skills} and would love to bring that value to {Company}.

If you have a moment, I’d appreciate any insights you could share.

Best regards,
{Name}
{Portfolio}`,
        tags: ['Networking', 'Referral'],
    },
    {
        id: 'internship-app-status',
        category: 'Internship',
        title: 'Internship Status Inquiry',
        subject: 'Checking in on Internship Application - {Name}',
        body: `Dear Hiring Team,

I hope this email finds you well.

I applied for the {Role} internship at {Company} two weeks ago and wanted to express my continued interest in the position.

Since applying, I have further developed my skills in {Skills} by completing a project on {Project Name}. I remain very enthusiastic about the possibility of joining your team and contributing to your goals.

Could you please let me know if there are any updates regarding the status of my application?

Thank you for your time.

Best,
{Name}`,
        tags: ['Follow-up'],
    },

    // --- JOB APPLICATION ---
    {
        id: 'job-fresher-1',
        category: 'Job',
        title: 'Fresher Job Application',
        subject: 'Application for {Role} - {Name}',
        body: `Dear {Hiring Manager Name},

I am excited to apply for the {Role} position at {Company}. As a recent graduate from {College} with a degree in {Degree}, I am eager to begin my career in a dynamic environment like yours.

My background includes hands-on experience with {Skills} through various academic projects and internships. Notably, I {Major Project/Internship Achievement}. I am confident that my technical skills and quick learning ability would allow me to make an immediate contribution to the {Department} team.

Please find my resume attached. Thank you for considering my application. I look forward to the possibility of discussing this exciting opportunity with you.

Best regards,
{Name}
{Phone}`,
        tags: ['Formal', 'Fresher'],
    },
    {
        id: 'job-experienced-1',
        category: 'Job',
        title: 'Experienced Professional Application',
        subject: '{Role} Application - {Name} - {Years Of Experience} Exp',
        body: `Dear {Hiring Manager Name},

I am writing to apply for the {Role} position at {Company}, as advertised on {Source}. With over {Years Of Experience} years of experience in {Industry}, specializing in {Specialization}, I am confident in my ability to drive results for your team.

In my current role at {Current Company}, I led {Major Initiative} which resulted in {Quantifiable Result}. I admire {Company}'s commitment to {Company Value/Mission} and see a great alignment with my professional goals.

I am eager to bring my expertise in {Skills} to {Company}. My resume is attached for your review.

Thank you for your time and consideration.

Sincerely,
{Name}
{Portfolio}`,
        tags: ['Formal', 'Experienced'],
    },

    // --- FOLLOW UP ---
    {
        id: 'job-followup-1',
        category: 'Follow-up',
        title: 'Job Application Follow-up (General)',
        subject: 'Following up on my application for {Role} - {Name}',
        body: `Dear {Hiring Manager Name},

I recently applied for the {Role} position at {Company} and wanted to briefly reiterate my interest in the role.

I am confident that my skills in {Skills} and my passion for {Industry} would make me a great fit for your team. If there is any additional information you need regarding my application, please let me know.

Thank you again for your time and consideration.

Best regards,
{Name}`,
        tags: ['Follow-up', 'Polite'],
    },
    {
        id: 'interview-followup-1',
        category: 'Follow-up',
        title: 'Post-Interview Thank You',
        subject: 'Thank you - {Role} Interview - {Name}',
        body: `Dear {Interviewer Name},

Thank you very much for taking the time to speak with me today about the {Role} position at {Company}.

I really enjoyed learning more about {Topic Discussed} and the team's plans for {Project/Goal}. Our conversation further confirmed my interest in this opportunity. I am confident that my experience with {Skills} will allow me to hit the ground running.

Please let me know if there is any extra information I can provide. I look forward to hearing from you soon.

Best regards,
{Name}`,
        tags: ['Interview', 'Thank You'],
    },

    // --- NETWORKING ---
    {
        id: 'networking-alumni-1',
        category: 'Networking',
        title: 'Alumni Outreach',
        subject: 'Question from a fellow {College} student',
        body: `Hi {Alumni Name},

I’m {Name}, a current student at {College}. I noticed you graduated a few years ago and are now working as a {Role} at {Company}.

I’d love to hear about your journey from {College} to {Company}, as I am also interested in pursuing a career in {Industry}. Would you be open to a brief chat or offering some advice over email?

Thanks so much,
{Name}`,
        tags: ['Alumni', 'Casual'],
    },
    {
        id: 'networking-coffee-1',
        category: 'Networking',
        title: 'Coffee Chat Request',
        subject: 'Quick question about {Topic} / Coffee?',
        body: `Hi {Name},

I’ve been following your work on {Topic} and really loved your recent post about {Specific Point}.

I am currently working on something similar at {Current Role/Project} and would love to pick your brain for 15 minutes. I’m happy to buy you a virtual coffee or meet near your office if you are free next week.

Let me know if you have any availability.

Best,
{Name}`,
        tags: ['Casual', 'Networking'],
    },

    // --- NEGOTIATION ---
    {
        id: 'negotiation-salary',
        category: 'Negotiation',
        title: 'Salary Negotiation',
        subject: 'Offer for {Role} - {Name}',
        body: `Dear {Hiring Manager Name},

Thank you so much for offering me the {Role} position! I am thrilled about the opportunity to join the team at {Company}.

Before we finalize the details, I wanted to discuss the compensation package. Based on my research of market rates for this role in {City} and my experience in {Skills}, I was hoping we could discuss a base salary closer to {Target Salary}.

I am very excited about this opportunity and am confident I can bring significant value to the team. I am open to discussing other components of the package as well.

Best regards,
{Name}`,
        tags: ['Negotiation', 'Salary'],
    },

    // --- HR / COMPANY INTERACTIONS ---
    {
        id: 'hr-application-status',
        category: 'Company',
        title: 'Application Status Inquiry',
        subject: 'Application Status - {Role} - {Name}',
        body: `Dear Hiring Team,

I hope this email finds you well.

I applied for the {Role} position on {Date} and wanted to check in on the status of my application. I am very interested in this opportunity and believe my background in {Skills} makes me a strong candidate.

Please let me know if you need any further information from my end.

Best regards,
{Name}`,
        tags: ['HR', 'Follow-up'],
    },
    {
        id: 'hr-onboarding-query',
        category: 'Company',
        title: 'Onboarding Details Inquiry',
        subject: 'Onboarding - {Role} - {Name}',
        body: `Hi {HR Name},

I am excited to start my journey with {Company} on {Start Date}!

I wanted to reach out to check if there are any specific documents, equipment, or preparations I should be aware of before my first day. I want to ensure I am fully prepared to hit the ground running.

Looking forward to joining the team.

Best regards,
{Name}`,
        tags: ['HR', 'Onboarding'],
    },
    {
        id: 'hr-leave-request',
        category: 'Company',
        title: 'Formal Leave Request',
        subject: 'Leave Request - {Name} - {Dates}',
        body: `Dear {Manager/HR Name},

I am writing to formally request leave from {Start Date} to {End Date} due to {Reason}.

I have ensured that my current tasks are up to date and have briefed {Colleague Name} on pending items to ensure smooth continuity in my absence. I will be available via email for any urgent matters.

Thank you for your understanding.

Best,
{Name}`,
        tags: ['HR', 'Admin'],
    },
    {
        id: 'hr-culture-inquiry',
        category: 'Company',
        title: 'Company Culture Question',
        subject: 'Question regarding {Company} Culture - {Name}',
        body: `Dear {Contact Name},

I am currently in the process of interviewing for the {Role} position and have been really impressed by what I've learned so far.

I deeply value a collaborative and growth-oriented work environment. Could you share a bit more about how {Company} supports professional development and team bonding? Gaining this insight would be very helpful as I consider my next steps.

Thank you for your time.

Best regards,
{Name}`,
        tags: ['Culture', 'Inquiry'],
    },
    {
        id: 'hr-offer-acceptance',
        category: 'Company',
        title: 'Offer Acceptance',
        subject: 'Accepting Offer for {Role} - {Name}',
        body: `Dear {Hiring Manager Name},

I am delighted to accept the offer for the {Role} position at {Company}!

I look forward to bringing my skills in {Skills} to the team and contributing to {Company}'s success. As discussed, my start date will be {Start Date}.

Please let me know if there are any additional steps or paperwork needed prior to my arrival.

Sincerely,
{Name}`,
        tags: ['HR', 'Success'],
    },
    {
        id: 'hr-resignation',
        category: 'Company',
        title: 'Professional Resignation',
        subject: 'Resignation - {Name}',
        body: `Dear {Manager Name},

Please accept this letter as formal notification that I am resigning from my position as {Role} at {Company}. My last day will be {Date}.

I want to thank you for the opportunities I have had during my time here. I have learned a great deal and enjoyed working with the team. I will do everything possible to ensure a smooth transition of my duties before my departure.

I wish {Company} continued success in the future.

Sincerely,
{Name}`,
        tags: ['HR', 'Formal'],
    },

    // --- REJECTION ---
    {
        id: 'rejection-inquiry',
        category: 'Follow-up',
        title: 'Asking for Feedback after Rejection',
        subject: 'Re: Application for {Role}',
        body: `Dear {Hiring Manager Name},

Thank you for getting back to me. While I am disappointed to hear that I won't be moving forward, I appreciate you taking the time to review my application.

If possible, I would be very grateful for any brief feedback you could share regarding my application or interview. I am always looking to improve and would value your perspective.

I hope we can stay in touch for future opportunities.

Best regards,
{Name}`,
        tags: ['Feedback', 'Growth'],
    }
];
