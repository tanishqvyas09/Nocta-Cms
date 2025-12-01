// pages/index.js
import { useEffect, useState } from 'react';

// ---- SCHEMA START (your JSON schema embedded) ----
const SCHEMA = [
  {
    "table": "digital_spectrum_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "digital_spectrum_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "language_code", "type": "text", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "tunnel_questions_translations",
    "columns": [
      { "column": "tunnel_questions_id", "type": "uuid", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "question_2", "type": "text", "nullable": "NO" },
      { "column": "question_3", "type": "text", "nullable": "NO" },
      { "column": "closing_statement", "type": "text", "nullable": "YES" },
      { "column": "subtitle", "type": "text", "nullable": "NO" },
      { "column": "opening_line1", "type": "text", "nullable": "NO" },
      { "column": "opening_line2", "type": "text", "nullable": "NO" },
      { "column": "closing_line1", "type": "text", "nullable": "NO" },
      { "column": "closing_line2", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "opening_statement", "type": "text", "nullable": "YES" },
      { "column": "question_1", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "digital_spectrum_cards",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "card_number", "type": "integer", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "hero_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "hero_section_translations",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "hero_section_id", "type": "uuid", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "title_line2", "type": "text", "nullable": "NO" },
      { "column": "subtitle", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "title_line1", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "galaxy_journey_cards",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "galaxy_journey_section_id", "type": "uuid", "nullable": "YES" },
      { "column": "card_number", "type": "integer", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "galaxy_journey_cards_translations",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "card_id", "type": "uuid", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "card_title", "type": "text", "nullable": "NO" },
      { "column": "card_description", "type": "text", "nullable": "NO" },
      { "column": "tagline_1", "type": "text", "nullable": "NO" },
      { "column": "tagline_2", "type": "text", "nullable": "NO" },
      { "column": "tagline_3", "type": "text", "nullable": "NO" },
      { "column": "tagline_4", "type": "text", "nullable": "NO" },
      { "column": "tagline_5", "type": "text", "nullable": "NO" },
      { "column": "modal_overview", "type": "text", "nullable": "NO" },
      { "column": "modal_content", "type": "text", "nullable": "NO" },
      { "column": "modal_cta_button", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "digital_spectrum_cards_translations",
    "columns": [
      { "column": "card_id", "type": "uuid", "nullable": "NO" },
      { "column": "language_code", "type": "text", "nullable": "NO" },
      { "column": "card_title", "type": "text", "nullable": "NO" },
      { "column": "card_description", "type": "text", "nullable": "NO" },
      { "column": "bullet_1", "type": "text", "nullable": "NO" },
      { "column": "bullet_2", "type": "text", "nullable": "NO" },
      { "column": "bullet_3", "type": "text", "nullable": "NO" },
      { "column": "bullet_4", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "tunnel_questions",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "galaxy_journey_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "galaxy_journey_section_translations",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "galaxy_journey_section_id", "type": "uuid", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" },
      { "column": "heading_line2", "type": "text", "nullable": "NO" },
      { "column": "subtitle", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnership_categories",
    "columns": [
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "category_id", "type": "character varying", "nullable": "NO" },
      { "column": "icon_name", "type": "character varying", "nullable": "NO" }
    ]
  },
  {
    "table": "partnership_categories_translations",
    "columns": [
      { "column": "category_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "content_heading", "type": "text", "nullable": "NO" },
      { "column": "content_description", "type": "text", "nullable": "NO" },
      { "column": "benefit_1", "type": "text", "nullable": "NO" },
      { "column": "benefit_2", "type": "text", "nullable": "NO" },
      { "column": "benefit_3", "type": "text", "nullable": "NO" },
      { "column": "benefit_4", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "category_title", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnership_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "partnership_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "subtitle", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "stats_and_brands_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "stats_and_brands_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "brands_heading_line1", "type": "text", "nullable": "NO" },
      { "column": "brands_heading_highlight", "type": "text", "nullable": "NO" },
      { "column": "stats_subtitle", "type": "text", "nullable": "NO" },
      { "column": "stats_heading_line1", "type": "text", "nullable": "NO" },
      { "column": "stats_heading_highlight", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "brands_subtitle", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "stats",
    "columns": [
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "stat_number", "type": "character varying", "nullable": "NO" },
      { "column": "suffix", "type": "character varying", "nullable": "NO" }
    ]
  },
  {
    "table": "stats_translations",
    "columns": [
      { "column": "stat_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "label", "type": "text", "nullable": "NO" },
      { "column": "sublabel", "type": "text", "nullable": "YES" }
    ]
  },
  {
    "table": "brands",
    "columns": [
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "brand_name", "type": "character varying", "nullable": "NO" },
      { "column": "logo_url", "type": "text", "nullable": "NO" },
      { "column": "logo_type", "type": "character varying", "nullable": "YES" }
    ]
  },
  {
    "table": "trust_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "trust_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "subtitle", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "trust_cards",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "card_key", "type": "character varying", "nullable": "NO" }
    ]
  },
  {
    "table": "trust_cards_translations",
    "columns": [
      { "column": "card_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "label", "type": "text", "nullable": "NO" },
      { "column": "description", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "title", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "testimonials_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "testimonials_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "testimonials",
    "columns": [
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "person_name", "type": "character varying", "nullable": "NO" },
      { "column": "avatar_url", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "testimonials_translations",
    "columns": [
      { "column": "testimonial_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "role", "type": "text", "nullable": "NO" },
      { "column": "testimonial_text", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_tags",
    "columns": [
      { "column": "case_study_id", "type": "uuid", "nullable": "NO" },
      { "column": "tag_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "case_studies_highlights",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "case_study_id", "type": "uuid", "nullable": "YES" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "case_studies_highlights_translations",
    "columns": [
      { "column": "highlight_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "highlight_text", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "case_studies_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_filters",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "filter_key", "type": "character varying", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_filters_translations",
    "columns": [
      { "column": "filter_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "filter_name", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies",
    "columns": [
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "case_study_key", "type": "character varying", "nullable": "NO" },
      { "column": "category", "type": "character varying", "nullable": "NO" },
      { "column": "image_url", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_translations",
    "columns": [
      { "column": "case_study_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "outcome", "type": "text", "nullable": "NO" },
      { "column": "summary", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "title", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_tags_master",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "tag_key", "type": "character varying", "nullable": "NO" }
    ]
  },
  {
    "table": "case_studies_tags_translations",
    "columns": [
      { "column": "tag_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "tag_name", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnerships_partner_types_translations",
    "columns": [
      { "column": "partner_type_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "title", "type": "text", "nullable": "NO" },
      { "column": "description", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnerships_why_tabs",
    "columns": [
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "tab_key", "type": "character varying", "nullable": "NO" },
      { "column": "image_url", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnerships_why_tabs_translations",
    "columns": [
      { "column": "tab_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "description", "type": "text", "nullable": "NO" },
      { "column": "header", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "title", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnerships_form_submissions",
    "columns": [
      { "column": "submitted_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "processed_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "company", "type": "character varying", "nullable": "NO" },
      { "column": "message", "type": "text", "nullable": "NO" },
      { "column": "status", "type": "character varying", "nullable": "YES" },
      { "column": "notes", "type": "text", "nullable": "YES" },
      { "column": "name", "type": "character varying", "nullable": "NO" },
      { "column": "email", "type": "character varying", "nullable": "NO" }
    ]
  },
  {
    "table": "partnerships_page_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "partnerships_page_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "hero_subtitle", "type": "text", "nullable": "NO" },
      { "column": "hero_card_label", "type": "text", "nullable": "NO" },
      { "column": "hero_card_heading_line1", "type": "text", "nullable": "NO" },
      { "column": "hero_card_heading_line2", "type": "text", "nullable": "NO" },
      { "column": "hero_card_description", "type": "text", "nullable": "NO" },
      { "column": "hero_button_text", "type": "text", "nullable": "NO" },
      { "column": "partner_types_heading", "type": "text", "nullable": "NO" },
      { "column": "partner_types_subtitle", "type": "text", "nullable": "NO" },
      { "column": "why_partner_heading", "type": "text", "nullable": "NO" },
      { "column": "why_partner_subtitle", "type": "text", "nullable": "NO" },
      { "column": "form_heading_line1", "type": "text", "nullable": "NO" },
      { "column": "form_heading_line2", "type": "text", "nullable": "NO" },
      { "column": "form_description", "type": "text", "nullable": "NO" },
      { "column": "form_email_label", "type": "text", "nullable": "NO" },
      { "column": "contact_email", "type": "text", "nullable": "NO" },
      { "column": "form_button_text", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "hero_heading", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnerships_partner_types",
    "columns": [
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "type_key", "type": "character varying", "nullable": "NO" },
      { "column": "icon_name", "type": "character varying", "nullable": "NO" }
    ]
  }
];
// ---- SCHEMA END ----

function getTableSchema(tableName) {
  const item = SCHEMA.find(s => s.table === tableName);
  return item ? item.columns : [];
}

function defaultValueForType(col) {
  const t = col.type.toLowerCase();
  if (t.includes('boolean')) return false;
  if (t.includes('int') || t.includes('numeric')) return 0;
  if (t.includes('timestamp') || t.includes('date')) return new Date().toISOString();
  return '';
}

export default function Admin() {
  const [tables, setTables] = useState([]);
  const [allTablesFromDB, setAllTablesFromDB] = useState([]);
  const [table, setTable] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingTables, setLoadingTables] = useState(true);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({});

  // Fetch all tables from database on mount
  useEffect(() => {
    fetchAllTables();
  }, []);

  useEffect(() => {
    if (table) fetchRows();
    // eslint-disable-next-line
  }, [table]);

  async function fetchAllTables() {
    setLoadingTables(true);
    try {
      const resp = await fetch('/api/tables');
      const data = await resp.json();
      
      if (data.tables && data.tables.length > 0) {
        setAllTablesFromDB(data.tables);
        setTables(data.tables);
        if (!table && data.tables.length > 0) {
          setTable(data.tables[0]);
        }
      } else {
        // Fallback to hardcoded schema if API fails
        const fallbackTables = SCHEMA.map(s => s.table);
        setTables(fallbackTables);
        setAllTablesFromDB([]);
        if (!table && fallbackTables.length > 0) {
          setTable(fallbackTables[0]);
        }
        if (data.error) {
          console.warn('Could not fetch tables from database:', data.error);
        }
      }
    } catch (e) {
      console.error('Error fetching tables:', e);
      // Fallback to hardcoded schema
      const fallbackTables = SCHEMA.map(s => s.table);
      setTables(fallbackTables);
      setAllTablesFromDB([]);
      if (!table && fallbackTables.length > 0) {
        setTable(fallbackTables[0]);
      }
    } finally {
      setLoadingTables(false);
    }
  }

  function initFormFromCols() {
    const cols = getTableSchema(table);
    const obj = {};
    cols.forEach(c => {
      obj[c.column] = c.column === 'id' ? '' : defaultValueForType(c);
    });
    setFormData(obj);
  }

  async function fetchRows() {
    setLoading(true);
    try {
      const resp = await fetch(`/api/${encodeURIComponent(table)}?limit=200`);
      const j = await resp.json();
      setRows(j.data || []);
    } catch (e) {
      alert('Fetch rows failed: ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  function startCreate() {
    initFormFromCols();
    setEditing('create');
  }

  function startEdit(row) {
    setFormData({ ...row });
    setEditing('edit');
  }

  async function handleCreate() {
    const cols = getTableSchema(table);
    const hasId = cols.some(c => c.column === 'id');
    const payload = { ...formData };
    if (hasId && !payload.id) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) payload.id = crypto.randomUUID();
    }
    const resp = await fetch(`/api/${encodeURIComponent(table)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const j = await resp.json();
    if (resp.ok) {
      fetchRows();
      setEditing(null);
    } else {
      alert('Create failed: ' + JSON.stringify(j));
    }
  }

  async function handleUpdate() {
    const resp = await fetch(`/api/${encodeURIComponent(table)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const j = await resp.json();
    if (resp.ok) {
      fetchRows();
      setEditing(null);
    } else {
      alert('Update failed: ' + JSON.stringify(j));
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete row with id = ' + id + '?')) return;
    const resp = await fetch(`/api/${encodeURIComponent(table)}?id=${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    const j = await resp.json();
    if (resp.ok) fetchRows();
    else alert('Delete failed: ' + JSON.stringify(j));
  }

  function renderInput(col) {
    const name = col.column;
    const t = col.type.toLowerCase();
    const value = formData[name] ?? '';
    
    const inputStyle = {
      width: '100%',
      padding: '10px 12px',
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: 8,
      color: '#ffffff',
      fontSize: 14,
      outline: 'none',
      transition: 'all 0.3s'
    };
    
    if (t.includes('boolean')) {
      return (
        <input
          type="checkbox"
          checked={!!value}
          onChange={e => setFormData({ ...formData, [name]: e.target.checked })}
          style={{
            width: 20,
            height: 20,
            cursor: 'pointer',
            accentColor: '#ff9a56'
          }}
        />
      );
    } else if (t.includes('int') || t.includes('numeric')) {
      return (
        <input 
          type="number" 
          value={value} 
          onChange={e => setFormData({ ...formData, [name]: e.target.value ? parseInt(e.target.value) : '' })}
          style={inputStyle}
        />
      );
    } else if (t.includes('timestamp') || t.includes('date')) {
      return (
        <input 
          type="datetime-local" 
          value={value ? value.substring(0, 16) : ''} 
          onChange={e => setFormData({ ...formData, [name]: e.target.value })}
          style={inputStyle}
        />
      );
    } else if (t.includes('text') && !t.includes('character')) {
      return (
        <textarea
          value={value}
          onChange={e => setFormData({ ...formData, [name]: e.target.value })}
          style={{
            ...inputStyle,
            minHeight: 80,
            resize: 'vertical',
            fontFamily: 'inherit'
          }}
        />
      );
    } else {
      return (
        <input 
          type="text" 
          value={value} 
          onChange={e => setFormData({ ...formData, [name]: e.target.value })}
          style={inputStyle}
        />
      );
    }
  }

  const cols = getTableSchema(table);

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 25%, #4a2c6d 50%, #2d1b4e 75%, #1a0b2e 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      color: '#ffffff',
      padding: 0,
      margin: 0
    }}>
      {/* Header */}
      <div style={{ 
        padding: '20px 40px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(26, 11, 46, 0.5)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
          <h1 style={{ 
            margin: 0,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: '0.5px',
            background: 'linear-gradient(135deg, #ff9a56 0%, #ff6b9d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>ATCON</h1>
          <span style={{ fontSize: 14, color: '#a0a0a0' }}>CMS Dashboard</span>
        </div>
        <div style={{ fontSize: 14, color: '#a0a0a0' }}>
          {tables.length} tables available
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '30px 40px' }}>
        {loadingTables ? (
          <div style={{ 
            padding: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: 12,
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, color: '#a0a0a0' }}>Loading tables...</p>
          </div>
        ) : (
          <>
            {/* Info Banner */}
            <div style={{ 
              marginBottom: 20,
              padding: '15px 20px',
              backgroundColor: 'rgba(255, 154, 86, 0.1)',
              border: '1px solid rgba(255, 154, 86, 0.3)',
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 10
            }}>
              <span style={{ fontSize: 20 }}>📊</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>
                  <strong>{tables.length} tables</strong> {allTablesFromDB.length > 0 ? 'loaded from database' : 'using hardcoded schema'}
                </p>
                {allTablesFromDB.length === 0 && (
                  <p style={{ margin: '5px 0 0 0', fontSize: 12, color: '#ff9a56' }}>
                    💡 Create the SQL function in Supabase to fetch all tables dynamically
                  </p>
                )}
              </div>
            </div>

            {/* Controls */}
            <div style={{ 
              marginBottom: 25,
              padding: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 15, flexWrap: 'wrap' }}>
                <label style={{ color: '#e0e0e0', fontSize: 14, fontWeight: 500 }}>Select table:</label>
                <select 
                  value={table} 
                  onChange={e => { setTable(e.target.value); setEditing(null); }}
                  style={{ 
                    padding: '10px 15px',
                    minWidth: 300,
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 8,
                    color: '#ffffff',
                    fontSize: 14,
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  {tables.map(t => <option key={t} value={t} style={{ backgroundColor: '#2d1b4e' }}>{t}</option>)}
                </select>
                
                <button 
                  onClick={fetchRows}
                  style={{ 
                    padding: '10px 20px',
                    backgroundColor: 'rgba(255, 154, 86, 0.2)',
                    border: '1px solid #ff9a56',
                    borderRadius: 8,
                    color: '#ff9a56',
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={e => e.target.style.backgroundColor = 'rgba(255, 154, 86, 0.3)'}
                  onMouseOut={e => e.target.style.backgroundColor = 'rgba(255, 154, 86, 0.2)'}
                >
                  🔄 Refresh
                </button>
                
                <button 
                  onClick={startCreate}
                  style={{ 
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #ff9a56 0%, #ff6b9d 100%)',
                    border: 'none',
                    borderRadius: 8,
                    color: '#ffffff',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    boxShadow: '0 4px 15px rgba(255, 154, 86, 0.3)'
                  }}
                  onMouseOver={e => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={e => e.target.style.transform = 'translateY(0)'}
                >
                  ➕ Create New Row
                </button>
                
                <button 
                  onClick={fetchAllTables}
                  style={{ 
                    padding: '10px 20px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 8,
                    color: '#e0e0e0',
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={e => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
                  onMouseOut={e => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                >
                  🔁 Reload Tables
                </button>
              </div>
            </div>
          </>
        )}

        {/* Data Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: editing ? '1fr 450px' : '1fr', gap: 25, alignItems: 'flex-start' }}>
          {/* Rows Table */}
          <div style={{ minWidth: 0 }}>
            <h3 style={{ 
              margin: '0 0 15px 0',
              fontSize: 20,
              fontWeight: 600,
              color: '#ffffff'
            }}>
              Rows ({rows.length})
            </h3>
            {loading ? (
              <div style={{ 
                padding: 40,
                textAlign: 'center',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                color: '#a0a0a0'
              }}>Loading…</div>
            ) : (
              <div style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                overflow: 'hidden'
              }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ 
                    borderCollapse: 'collapse',
                    width: '100%',
                    minWidth: 600
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: 'rgba(255, 154, 86, 0.1)' }}>
                        {cols.slice(0, 6).map(c => (
                          <th key={c.column} style={{ 
                            padding: '12px 15px',
                            textAlign: 'left',
                            fontSize: 13,
                            fontWeight: 600,
                            color: '#ff9a56',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                          }}>
                            {c.column}
                          </th>
                        ))}
                        <th style={{ 
                          padding: '12px 15px',
                          textAlign: 'left',
                          fontSize: 13,
                          fontWeight: 600,
                          color: '#ff9a56',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                          actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r, idx) => (
                        <tr key={idx} style={{ 
                          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'}
                        onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          {cols.slice(0, 6).map(c => (
                            <td key={c.column + idx} style={{ 
                              padding: '12px 15px',
                              fontSize: 13,
                              color: '#e0e0e0',
                              maxWidth: 200,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}>
                              {String(r[c.column] ?? '')}
                            </td>
                          ))}
                          <td style={{ padding: '12px 15px' }}>
                            <button 
                              onClick={() => startEdit(r)}
                              style={{ 
                                padding: '6px 12px',
                                backgroundColor: 'rgba(255, 154, 86, 0.2)',
                                border: '1px solid #ff9a56',
                                borderRadius: 6,
                                color: '#ff9a56',
                                fontSize: 12,
                                fontWeight: 500,
                                cursor: 'pointer',
                                marginRight: 8
                              }}
                            >
                              Edit
                            </button>
                            {r.id ? (
                              <button 
                                onClick={() => handleDelete(r.id)}
                                style={{ 
                                  padding: '6px 12px',
                                  backgroundColor: 'rgba(255, 107, 157, 0.2)',
                                  border: '1px solid #ff6b9d',
                                  borderRadius: 6,
                                  color: '#ff6b9d',
                                  fontSize: 12,
                                  fontWeight: 500,
                                  cursor: 'pointer'
                                }}
                              >
                                Delete
                              </button>
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Editor Panel */}
          {(editing === 'create' || editing === 'edit') && (
            <div style={{ 
              position: 'sticky',
              top: 20,
              maxHeight: 'calc(100vh - 100px)',
              overflowY: 'auto'
            }}>
              <h3 style={{ 
                margin: '0 0 15px 0',
                fontSize: 20,
                fontWeight: 600,
                color: '#ffffff'
              }}>
                {editing === 'create' ? '➕ Create New Row' : '✏️ Edit Row'}
              </h3>
              
              <div style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: 20
              }}>
                <div style={{ display: 'grid', gap: 15 }}>
                  {cols.map(c => (
                    <div key={c.column} style={{ display: 'flex', flexDirection: 'column' }}>
                      <label style={{ 
                        fontSize: 13,
                        fontWeight: 500,
                        color: '#e0e0e0',
                        marginBottom: 6
                      }}>
                        {c.column} <span style={{ color: '#a0a0a0', fontSize: 11 }}>({c.type})</span>
                      </label>
                      <div style={{ position: 'relative' }}>
                        {renderInput(c)}
                      </div>
                    </div>
                  ))}
                  <div style={{ 
                    display: 'flex',
                    gap: 10,
                    marginTop: 10,
                    position: 'sticky',
                    bottom: 0,
                    backgroundColor: 'rgba(26, 11, 46, 0.95)',
                    padding: '15px 0 0 0',
                    marginLeft: -20,
                    marginRight: -20,
                    paddingLeft: 20,
                    paddingRight: 20,
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    {editing === 'create' ? (
                      <button 
                        onClick={handleCreate}
                        style={{ 
                          flex: 1,
                          padding: '12px',
                          background: 'linear-gradient(135deg, #ff9a56 0%, #ff6b9d 100%)',
                          border: 'none',
                          borderRadius: 8,
                          color: '#ffffff',
                          fontSize: 14,
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          boxShadow: '0 4px 15px rgba(255, 154, 86, 0.3)'
                        }}
                      >
                        Create
                      </button>
                    ) : (
                      <button 
                        onClick={handleUpdate}
                        style={{ 
                          flex: 1,
                          padding: '12px',
                          background: 'linear-gradient(135deg, #ff9a56 0%, #ff6b9d 100%)',
                          border: 'none',
                          borderRadius: 8,
                          color: '#ffffff',
                          fontSize: 14,
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          boxShadow: '0 4px 15px rgba(255, 154, 86, 0.3)'
                        }}
                      >
                        Update
                      </button>
                    )}
                    <button 
                      onClick={() => { setEditing(null); }}
                      style={{ 
                        flex: 1,
                        padding: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: 8,
                        color: '#e0e0e0',
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ 
          marginTop: 30,
          paddingTop: 30,
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }} />
        
        {allTablesFromDB.length === 0 && (
          <div style={{ 
            marginTop: 20,
            padding: 20,
            backgroundColor: 'rgba(255, 193, 7, 0.1)',
            border: '1px solid rgba(255, 193, 7, 0.3)',
            borderRadius: 12
          }}>
            <h3 style={{ 
              margin: '0 0 15px 0',
              fontSize: 18,
              fontWeight: 600,
              color: '#ffc107'
            }}>
              📝 Setup Instructions: Fetch All Tables from Database
            </h3>
            <p style={{ margin: '0 0 15px 0', color: '#e0e0e0', fontSize: 14 }}>
              Currently showing only {tables.length} hardcoded tables. To fetch all tables dynamically:
            </p>
            <ol style={{ color: '#e0e0e0', fontSize: 14, lineHeight: 1.8 }}>
              <li>Go to your Supabase Dashboard → SQL Editor</li>
              <li>Run this SQL command:</li>
            </ol>
            <pre style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              padding: 15,
              borderRadius: 8,
              overflow: 'auto',
              fontSize: 12,
              color: '#a0ffa0',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
{`CREATE OR REPLACE FUNCTION get_all_table_names()
RETURNS TABLE(table_name text) 
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT tablename::text 
  FROM pg_tables 
  WHERE schemaname = 'public'
  ORDER BY tablename;
$$;

GRANT EXECUTE ON FUNCTION get_all_table_names() TO service_role;`}
            </pre>
            <ol start="3" style={{ color: '#e0e0e0', fontSize: 14, lineHeight: 1.8 }}>
              <li>Click the "Reload Tables" button above</li>
              <li>All tables will appear in the dropdown!</li>
            </ol>
          </div>
        )}
        
        <div style={{ 
          marginTop: 30,
          padding: 20,
          textAlign: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#a0a0a0',
          fontSize: 13
        }}>
          <p style={{ margin: 0 }}>
            🔐 <strong>Security Note:</strong> This is an admin UI. Use server API keys carefully and add authentication before exposing publicly.
          </p>
        </div>
      </div>
    </div>
  );
}
