## Index


#### <a name="Introduction"></a>Introduction

##### [[#Introduction]]
##### [[#Commit Message Structure]]
[[#Type]]
[[#Scope (Optional)]]
[[#Message]]
##### [[#Guidelines]]
[[#Excluded Symbols]]
[[#Examples]]
##### [[#Conclusion]]

---
## Introduction

Git commit messages are an essential part of maintaining a well-organized and collaborative codebase. Clear and informative commit messages make it easier to understand the history of a project and collaborate with others. This document outlines best practices for writing Git commit messages to help maintain consistency and clarity in your repository.

## Commit Message Structure

A well-structured commit message typically consists of three parts:

1. **Type:** Describes the purpose of the commit.
2. **Scope (optional):** Specifies the component or area of the project the commit affects.
3. **Message:** Provides a concise and informative description of the changes.

General case:

```
Type(Scope): informative comment.
```

Here's an example of a well-structured commit message:

```
fix(app/css): Header font colour change to 'Blue'.
```

### Type

Choose one of the following types to describe the nature of your commit:

- `feat`: A new feature or functionality.
- `fix`: A bug fix.
- `chore`: Routine tasks, maintenance, or refactoring.
- `style`: Code style or formatting changes.
- `test`: Adding or modifying tests.
- `perf`: Performance improvements.
- `revert`: Reverting a previous commit.
- `ci`: Changes to the continuous integration pipeline.
- `build`: Changes related to the build system or dependencies.
- `refactor`: Code refactoring without adding new features or fixing bugs.
- `git`: For modifications or updates to the repository structure.
- `docs`: For modifications, updates or inclusion of documentation.

### Scope (Optional)

The scope provides additional context about which part of the project the commit affects. It can be a component, module, or directory. For example:

- `feat(user-auth)`: Changes related to user authentication.
- `fix(api/validation)`: A fix in the validation logic of the API.
- `style(app/css)`: Code style changes in the CSS.

### Message

The commit message should be concise and informative. It should explain what the commit does and why it's necessary.

---
## Guidelines

Follow these guidelines to write effective commit messages:

1. **Keep it concise:** Limit the subject line (type and scope) to 50 characters or less. This ensures readability in various contexts.

2. **Use the imperative mood:** Write commit messages in the imperative form, e.g., "add feature" rather than "added feature."

3. **Capitalize the subject:** Start the subject line with a capital letter.

4. **Use the body for details:** Provide additional context and details in the commit body, if needed. Separate the subject from the body with a blank line.

5. **Reference issues:** If your commit is related to a specific issue or task, reference it in the message (e.g., "Closes #123" or "Fixes #456").

6. **Be consistent:** Follow the same conventions and structure throughout the repository to maintain consistency.

### Excluded Symbols

1. **\\n**
	 **Newlines/Line Breaks:** Avoid including line breaks or newlines within the commit message's subject line. A newline is typically interpreted as the end of the subject line.
    
2. **# 
	(Hash/Pound Sign):** Be careful when using the "#" symbol, as Git often interprets it as the beginning of a comment. To reference issues or tasks, it's best to use it as "Closes #123" or "Fixes #456."
    
3. **$
	Dollar Sign:** The dollar sign can have special meaning in certain contexts, and using it carelessly in commit messages may lead to unintended consequences.
    
4. **\\**
	**Backslash:** The backslash is used as an escape character in various contexts, so using it in commit messages should be done sparingly.
    
5. *
	**Asterisk:** While not always problematic, an asterisk might be interpreted as a wildcard character in some cases, so it's best to avoid using it in the subject line.
    
6. **:
	Colon:** While colons are not strictly forbidden, they can sometimes be used to separate elements like the commit type, scope, and message. Using colons as part of the message text should be done with care.
    
7. **|
	Vertical Bar:** Git uses the vertical bar in command-line operations, so it's best to avoid using it in commit messages.
    
8. **^
	Caret:** The caret is used for indicating special commit references (e.g., HEAD^), so be cautious when using it within the message.
    
9. **~
	Tilde:** Tildes are used in commit references (e.g., HEAD~2), so consider their usage within commit messages.
    
10. **%
		Percent Sign:** The percent sign can have special meanings in shell scripts and other contexts, so use it with care.
### Examples

Here are some examples of well-formatted commit messages:

- **New Feature:**
  ```
  feat(profile): add user avatar upload feature
  ```

- **Bug Fix with Reference to Issue:**
  ```
  fix(api/validation): correct input validation logic (Fixes #123)
  ```

- **Documentation Update:**
  ```
  docs(readme): update installation instructions
  ```

---
## Conclusion

Clear and well-structured commit messages will allow us to easily reference certain issues and critical information in an efficient manner.
Please familiarise yourself with these conversions and feel free to reference this document should you ever feel uncertain.

Following these conventions will help us keep our Git repository organised and understandable by all contributors.

---
