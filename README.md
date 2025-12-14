# Wistia Zapier Integration

## Overview

This integration connects Zapier with the Wistia API to enable basic but high-value video automations. It allows users to trigger workflows when new media is created in Wistia and to upload media into Wistia projects from other Zapier-supported apps.

The scope of this integration is intentionally minimal and focused, designed to demonstrate how to build a functional Zapier integration from scratch using the Zapier Platform CLI.

---

## Supported Use Cases

The integration currently supports the following use cases:

- Trigger workflows when a new media item is created in a Wistia account
- Optionally filter media triggers by project
- Upload (import) new media into a specific Wistia project using files or attachments from other Zapier apps
- Select Wistia projects dynamically when configuring triggers and actions

---

## Authentication

Authentication is handled via a Wistia API Token using a Bearer token.

**Header format:**

```http
Authorization: Bearer <API_TOKEN>
```

### Test Call

To validate authentication, the following request is performed:

```http
GET https://api.wistia.com/v1/account
```

A successful response confirms that the provided token is valid and has access to the user’s Wistia account.

---

## Triggers & Actions

### Trigger: Media

- Fires when a new media item is created in the authenticated Wistia account
- Implemented using polling
- Users may optionally filter by project
- Deduplication is handled using the media `id`

**Endpoint used:**

```http
GET https://api.wistia.com/v1/medias
```

**Query parameters:**

```js
{
  sort_by: 'created',
  sort_direction: 0,
  per_page: 100,
  page: 1,
  project_id: optional
}
```

---

### Hidden Helper Trigger: Project

- Retrieves Wistia projects
- Used only to populate dynamic dropdowns for project selection
- Marked as hidden to avoid exposing unnecessary triggers to users

**Endpoint used:**

```http
GET https://api.wistia.com/v1/projects
```

---

### Action: Create Media

- Uploads a new media item into a selected Wistia project
- Uses Wistia’s URL-based media import
- Accepts files or attachments from other Zapier-supported apps

**Endpoint used:**

```http
POST https://upload.wistia.com/
```

**Content type:**

```http
application/x-www-form-urlencoded
```

**Fields:**

```js
{
  project_id: required,
  name: optional,
  description: optional,
  file: required
}
```

Zapier represents file inputs as URLs, regardless of whether they originate from direct uploads or attachments from other apps (for example, email attachments). This allows the action to support uploads from multiple sources without downloading and re-streaming files within the integration.

---

## Tradeoffs

The following tradeoffs were made intentionally:

- The integration includes only one primary trigger and one action to limit scope
- Advanced pagination, webhooks, and additional CRUD operations were not implemented

---

## Assumptions

- The authenticated user has access to the relevant Wistia projects
- Media creation volume is moderate and suitable for polling
- Users primarily need simple media automations rather than full API coverage

---

## Use of AI Tools

AI-assisted tools were used during development to improve productivity and reduce boilerplate, while all architectural decisions, scoping, and final implementations were reviewed and driven manually.

### Tools Used

- **GitHub Copilot (VS Code)**
  - Used primarily through inline code suggestions
  - Helped with repetitive patterns such as output field definitions, type scaffolding, and object mappings
  - All suggestions were reviewed, adjusted, or rejected as needed

- **GitHub Copilot Chat**
  - Used to assist with specific implementation tasks, such as:
    - Completing output field schemas based on sample response objects
    - Generating TypeScript interfaces/types from API response samples
    - Creating new triggers following an existing file structure and style

  Example prompts used:

  ```text
  based on #file:media-sample.ts , help me complete the outputFields array.
  To access object properties, use the syntax 'object__prop'
  ```

  ```text
  based on #file:media-sample.ts , help me create a Media interface or type
  ```

  ```text
  keeping a style similar to #file:media.ts , create a trigger for the `project` entity.
  Also, create a sample file in the #file:samples directory, similar to #file:media-sample.ts.
  The Project data has a structure like this: ...
  ```

- **ChatGPT**
  - Used as a writing and review aid for documentation
  - Helped refine wording, structure, and clarity of the README

---

## App URLs

- Zapier App:  
  https://developer.zapier.com/app/234296

- Private App Invite:  
  https://zapier.com/developer/public-invite/234296/477983/afc792f493358696d4c355f8efac1ff1/
