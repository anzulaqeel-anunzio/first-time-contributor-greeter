// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
    try {
        const token = core.getInput('token');
        const prMessage = core.getInput('pr_message');
        const issueMessage = core.getInput('issue_message');

        const octokit = github.getOctokit(token);
        const context = github.context;
        const { owner, repo } = context.repo;

        // Determine event type: 'issues' or 'pull_request'
        const eventName = context.eventName;

        // Sometimes 'pull_request' events trigger 'issues' logic if not careful, 
        // but here we check payload specifics.

        let payload = context.payload;
        if (payload.action !== 'opened') {
            console.log('Not a new issue/PR opened event. Skipping.');
            return;
        }

        let isFirstTime = false;
        // GitHub provides 'author_association' in payload
        // Values: OWNER, MEMBER, COLLABORATOR, CONTRIBUTOR, FIRST_TIMER, FIRST_TIME_CONTRIBUTOR, NONE
        const authorAssociation = payload.issue ? payload.issue.author_association : payload.pull_request.author_association;

        console.log(`Author Association: ${authorAssociation}`);

        if (authorAssociation === 'FIRST_TIMER' || authorAssociation === 'FIRST_TIME_CONTRIBUTOR') {
            isFirstTime = true;
        } else if (authorAssociation === 'NONE') {
            // Double check via API if unsure (sometimes 'NONE' appears for very first time before index updates)
            // ideally checking list of past issues/PRs from this user.
            // For simplicity, we trust the association or just proceed if it is strictly 'NONE' which suggests newness.
            isFirstTime = true;
        }

        if (!isFirstTime) {
            console.log('Not a first-time contributor.');
            return;
        }

        let messageToSend = '';
        let issueNumber = 0;

        if (eventName === 'pull_request') {
            messageToSend = prMessage;
            issueNumber = payload.pull_request.number;
        } else if (eventName === 'issues') {
            messageToSend = issueMessage;
            issueNumber = payload.issue.number;
        } else {
            return;
        }

        console.log(`First timer detected! Posting welcome message to #${issueNumber}.`);

        await octokit.rest.issues.createComment({
            owner,
            repo,
            issue_number: issueNumber,
            body: messageToSend
        });

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
