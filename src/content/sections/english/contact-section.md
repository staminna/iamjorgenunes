---
enable: true
title: "Got a project on your mind?"
description: "Looking for a forward deployed AI engineer or an AI platform engineer for agentic workflows, RAG, MCP integrations, cloud infrastructure, CI/CD or DevSecOps? Send a message and I'll get back to you."

map:
  enable: false
  position: "right"
  title: ""
  url: ""

contactInformation:
  - title: "Location"
    icon: "/images/icons/svg/location-filled.svg"
    description: "Pombal, Portugal — CET hours; remote, hybrid or relocation (incl. Brussels)"
    button:
      enable: false
      label: ""
      url: ""

  - title: "Email"
    icon: "/images/icons/svg/message-filled.svg"
    description: |
      stamina.nunes@gmail.com
    button:
      enable: true
      label: "Send Email"
      url: "mailto:stamina.nunes@gmail.com"

  - title: "Phone"
    icon: "/images/icons/svg/phone-filled.svg"
    description: |
      +351 914 764 120
    button:
      enable: true
      label: "Call Anytime"
      url: "tel:+351914764120"

form:
  emailSubject: "New message from iamjorgenunes.com"
  submitButton:
    enable: true
    label: "SEND MESSAGE"

  inputs:
    - label: ""
      placeholder: "Full Name *"
      name: "Full Name"
      required: true
      halfWidth: true
      defaultValue: ""
    - label: ""
      placeholder: "Email Address *"
      name: "Email Address"
      required: true
      type: "email"
      halfWidth: true
      defaultValue: ""
    - label: ""
      placeholder: "Subject *"
      name: "Subject"
      required: false
      halfWidth: false
      dropdown:
        type: ""
        items:
          - label: "AI agents / agentic workflows / MCP"
            value: "AI agents / agentic workflows / MCP"
            selected: false
          - label: "RAG, evaluation & guardrails"
            value: "RAG, evaluation & guardrails"
            selected: false
          - label: "AI platform / cloud infrastructure (AWS, GCP, Terraform)"
            value: "AI platform / cloud infrastructure (AWS, GCP, Terraform)"
            selected: false
          - label: "Kubernetes / Docker / containers"
            value: "Kubernetes / Docker / containers"
            selected: false
          - label: "CI/CD, DevSecOps & delivery"
            value: "CI/CD, DevSecOps & delivery"
            selected: false
          - label: "Fullstack product engineering"
            value: "Fullstack product engineering"
            selected: false
          - label: "Consulting / advisory"
            value: "Consulting / advisory"
            selected: false
          - label: "Other"
            value: "Other"
            selected: false
    - label: ""
      tag: "textarea"
      defaultValue: ""
      rows: "4"
      placeholder: "Tell me about your project *"
      name: "Message"
      required: true
      halfWidth: false
    - label: "I agree to be contacted about this enquiry."
      id: "privacy-policy"
      name: "Agreed Privacy"
      value: "Agreed"
      checked: false
      required: true
      type: "checkbox"
      halfWidth: false
      defaultValue: ""
    - note: success
      parentClass: "hidden text-sm message success"
      content: Thanks for reaching out — I'll reply shortly.
    - note: deprecated
      parentClass: "hidden text-sm message error"
      content: Something went wrong. You can also email me directly at [stamina.nunes@gmail.com](mailto:stamina.nunes@gmail.com).
---
