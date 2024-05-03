# Team 29

![image](/assets/resources/images/brand-images/team-29-bw.png)
## Project Contributors

- [Jia Chau (Git Lead)](/)
- [Casey Cramp (Team Leader + Dev Core) ](/)
- [Oluniyi Fakoyede (--)](/)
- [Taimoor Hashmi (Documentation Lead + --)](/)
- [James Potter (Team Admin + --)](/)
- [Tianyu XU (--)](/)
- [Qikai YANG (--)](/)
- [ Hilman Hazizi (--)](/)

---
# Activities
|       | Activity      | Description      | Date      |
|:--------| -------------:|-------------:|-------------:|
| [M1](/docs/meetings/M1.md)     | Meeting          | Notes : Agenda         | Mon 09/10/23  |
| [Pitch Video Production]()     | Filming | ROOM-B8+ ARTS-MUSIC          |			 |
| [WorkShop 1](/docs/workshops/workshop1.md)| --          | EOI Roation 2 + CV Submit        |	16/10/23		 |
| [WorkShop 2](/docs/workshops/workshop2.md)| --          | EOI Roation 3 + Aggregation         |	17/10/23		 |
| [report-template](/docs/reports/report-template.md)     | --          | -- |			--/--/23 |
| []()     | --          | -- |			--/--/23 |

# Useful Resources
|       | Type      | Complusory      | Date Contributed      |
|:--------| -------------:|-------------:|-------------:|
| [Git Commit Message Convension](/docs/guidelines/git-commit-convention.md)     | Guide          | Y         | Tue 31/10/23  |

# Git Branching Convention

## Introduction

Git branching is a powerful feature that allows developers to work on multiple aspects of a project simultaneously, collaborate efficiently, and maintain a clean and organized codebase. Establishing clear and consistent branching conventions is crucial for teams to streamline their development process.

## Branch Name Structure

Prefix the name of a branch with a category word using `/`, which indicates the type of task that is being solved with that branch. Some of the most used category words are:

| Category  | Meaning                                                |
|-----------|--------------------------------------------------------|
| hotfix    | For quickly fixing critical issues, usually with a temporary solution  |
| bugfix    | For fixing a bug                                       |
| feature   | For adding, removing, or modifying a feature           |
| test      | For experimenting with something that is not an issue  |
| wip       | For a work in progress                                 |

**Also, please specify which team is the branch associated with, i.e. frontend / backend** 

For example,

```
test/backend/api-post
```
```
feature/frontend/calendar
```

## Some Naming Conventions
 
### 1. Short well-defined tokens

Each of these tokens can be used to tell you to which part of your workflow each branch belongs. You can quickly tell which branches have reached each different stage, and you can group them together easily using Git's pattern matching options.

```
$ git branch --list "test/*"
test/foo
test/frabnotz

$ git branch --list "*/foo"
new/foo
test/foo
ver/foo
```

### 2. Avoid long descriptive names

Use shorter but still meaningful names.

Use lowercase letters.

Separate words with hyphens.

Be concise but descriptive.

### 3. Collaboration Guidelines
Regularly sync feature branches with the main branch.

Use pull requests for code reviews.

Delete branches after merging, except for long-term branches like main and dev.

This branching convention ensures a clear and organized version control workflow, making collaboration more efficient and enhancing codebase stability.



#### Please make sure your group leader/teammates are kept informed about the creations, merging and deletions of branches !


# Resolving Git Merge Conflicts

## Overview

Git merge conflicts occur when changes from two different branches cannot be automatically merged by Git. This often happens when two branches modify the same part of a file. Resolving conflicts is an essential skill for collaborative development. The common approach is to use the `rebase` command with the `--interactive` option.

## Step-by-Step Guide

1. **Open Terminal or Command Prompt:**
   - Navigate to your project directory using the command line.

2. **Ensure You Are on the Branch Where You Want to Apply Changes:**
   ```bash
   git checkout <branch-name>


## Instruction

1. Rebase Interactive:

Start the interactive rebase:

git rebase -i HEAD~n

Replace n with the number of commits you want to include in the rebase.

An editor will open with a list of commits. Change pick to edit for the commit where the conflict occurred.

2. Resolve Conflicts:

Git will stop at the commit where the conflict occurred.
Open the conflicting file(s) in your code editor.
Manually resolve the conflicts marked by Git in the file.

3. Mark as Resolved:

After resolving conflicts, stage the changes:

git add \<file1> \<file2> ...

4. Continue Rebase:

Continue the rebase:

git rebase --continue

5. Repeat if Necessary:

If there are multiple conflicts, Git may pause at each one. Repeat steps 4-6 until there are no more conflicts.

6. Complete Rebase:

Once all conflicts are resolved, complete the rebase:

git rebase --continue

7. Push Changes:

Force push to update the remote branch:

git push origin <branch-name> --force

Note: Be cautious with force pushing, especially if others are working on the same branch.


## Setting Default Merge Strategy

To set the default merge strategy for your repository, use the following command:

git config merge.defaultToUpstream <strategy>

Replace <strategy> with your preferred strategy, such as recursive, resolve, or octopus.

For example, to set the default merge strategy to recursive, use:

git config merge.defaultToUpstream recursive

By following these steps, you can effectively resolve Git merge conflicts and set default merge strategies. Remember to communicate with your team and follow best practices for collaboration to minimize conflicts and ensure a smooth development process.








