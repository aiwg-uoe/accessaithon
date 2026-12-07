export const milestones = {
  opening: { action: 'Register for the Opening Event', label: 'Opening Event Registration', at: '2027-02-03T12:00:00+00:00', registration: true },
  teams: { action: 'Register Your Team', label: 'Team Formation & Registration', at: '2027-02-11T12:00:00+00:00', registration: true,
    href: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=sAafLmkWiUWHiRCgaTTcYVr7CFFieIJGjpV2I7sWHPxUMzZYMkcxR1pPNDlYSEg4MUVRNU1OUUY0WC4u',
  },
  submission: { action: 'Submit Your Project', label: 'Project Submission Deadline', at: '2027-03-01T12:00:00+00:00' },
  shortlist: { label: 'Shortlist Announcement', before: true, at: '2027-03-11T23:59:00+00:00' },
  closing: { action: 'Register for the Closing Event', label: 'Closing Event Registration', at: '2027-03-10T12:00:00+00:00', registration: true },
};

export const notices: { label: string; at: string; before?: boolean }[] = Object.values(milestones);
