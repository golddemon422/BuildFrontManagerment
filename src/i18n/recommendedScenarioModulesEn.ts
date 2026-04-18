/**
 * 场景推荐库（managementScenariosCatalog）中各模块 code 在英文控制台下的展示名。
 * 与 moduleCatalogEn 中的内置模块表合并使用，覆盖未在 MODULE_NAME_SUMMARY_EN 声明的 code。
 */
export const RECOMMENDED_SCENARIO_MODULES_EN: Record<string, { name: string; summary: string }> = {
  // education
  student_archive: {
    name: 'Student profiles',
    summary: 'Basic identity and contact information.'
  },
  student_status: {
    name: 'Enrollment status',
    summary: 'Grade, major, and active status.'
  },
  student_number_info: {
    name: 'Student ID rules',
    summary: 'ID rules and uniqueness checks.'
  },
  class_mgmt: {
    name: 'Class management',
    summary: 'Rosters and classrooms.'
  },
  course_catalog: {
    name: 'Course catalog',
    summary: 'Titles, credits, and departments.'
  },
  teacher_mgmt: {
    name: 'Teacher directory',
    summary: 'Staff IDs, titles, and teaching load.'
  },
  exam_grade: {
    name: 'Exam grades',
    summary: 'Subjects and scores.'
  },
  timetable_mgmt: {
    name: 'Timetable',
    summary: 'Slots and room conflicts (placeholder).'
  },
  attendance_log: {
    name: 'Attendance',
    summary: 'Class or dorm check-ins.'
  },

  // ecommerce (product 见 MODULE_NAME_SUMMARY_EN)
  product_category: {
    name: 'Product categories',
    summary: 'Category tree and ordering.'
  },
  sku_mgmt: {
    name: 'SKU management',
    summary: 'Variants, barcodes, and pricing.'
  },
  order_list: {
    name: 'Order list',
    summary: 'Order lines and workflow status.'
  },
  shipping_mgmt: {
    name: 'Shipping',
    summary: 'Tracking numbers and carriers.'
  },
  return_after_sales: {
    name: 'Returns & after-sales',
    summary: 'Refunds and support tickets.'
  },
  shop_mgmt: {
    name: 'Store management',
    summary: 'Store credentials and operating categories.'
  },
  inventory_info: {
    name: 'Inventory',
    summary: 'Available quantity by warehouse.'
  },
  purchase_list: {
    name: 'Purchasing',
    summary: 'PO lines and receiving.'
  },
  customer_review: {
    name: 'Customer reviews',
    summary: 'Ratings and review content.'
  },

  // warehouse_logistics
  inbound: { name: 'Inbound receipts', summary: 'Goods receiving.' },
  outbound: { name: 'Outbound shipments', summary: 'Picking and dispatch.' },
  inventory_ledger: { name: 'Inventory ledger', summary: 'Batch-level stock.' },
  supplier_mgmt: { name: 'Suppliers', summary: 'Ratings and contacts.' },
  purchase_order: { name: 'Purchase orders', summary: 'Requisitions and receipts.' },
  transfer: { name: 'Transfers', summary: 'Inter-warehouse moves.' },
  logistics_tracking: {
    name: 'Shipment tracking',
    summary: 'Tracking milestones.'
  },
  delivery_status: {
    name: 'Last-mile delivery',
    summary: 'Delivery status and sign-off.'
  },

  // healthcare
  patient_archive: { name: 'Patient records', summary: 'IDs and allergy flags.' },
  registration: { name: 'Registration', summary: 'Appointments and departments.' },
  outpatient_record: { name: 'Outpatient visits', summary: 'Chief complaint and diagnosis.' },
  prescription: { name: 'Prescriptions', summary: 'Medications and instructions.' },
  lab_report: { name: 'Lab & imaging', summary: 'Test results.' },
  doctor_schedule: { name: 'Doctor schedules', summary: 'Slots and quotas.' },
  billing: { name: 'Billing', summary: 'Charge lines.' },
  drug_mgmt: { name: 'Drug catalog', summary: 'Formulary and batches.' },

  // hr
  employee_archive: { name: 'Employee records', summary: 'HR roster.' },
  dept_tree: { name: 'Org departments', summary: 'Org hierarchy.' },
  position_mgmt: { name: 'Positions', summary: 'Roles and headcount.' },
  attendance_hr: { name: 'Attendance', summary: 'Clock events and exceptions.' },
  payroll: { name: 'Payroll', summary: 'Pay runs and net pay.' },
  leave_approval: { name: 'Leave requests', summary: 'Annual and personal leave.' },
  onboarding: { name: 'Onboarding & offboarding', summary: 'Checklists.' },
  performance: { name: 'Performance reviews', summary: 'Cycles and scores.' },

  // finance
  income: { name: 'Income entries', summary: 'Revenue postings.' },
  expense: { name: 'Expense entries', summary: 'Spend categories.' },
  invoice: { name: 'Invoices', summary: 'AP / AR invoices.' },
  reconciliation: { name: 'Reconciliation', summary: 'Statement matching.' },
  settlement: { name: 'Settlements', summary: 'Platform settlements.' },
  payment_out: { name: 'Outgoing payments', summary: 'Payment requests.' },
  payment_in: { name: 'Incoming payments', summary: 'Customer receipts.' },
  finance_report: { name: 'Financial reports', summary: 'Report jobs.' },

  // property
  resident_archive: { name: 'Residents', summary: 'Owners and tenants.' },
  house_info: { name: 'Units & rooms', summary: 'Areas and title notes.' },
  property_bill: { name: 'Property bills', summary: 'Service charges.' },
  repair_ticket: { name: 'Maintenance tickets', summary: 'Work orders and satisfaction.' },
  parking: { name: 'Parking', summary: 'Permits and plates.' },
  visitor_log: { name: 'Visitors', summary: 'Visitor registration.' },
  community_notice: { name: 'Announcements', summary: 'Pinned notices.' },

  // fb_retail
  dish_mgmt: { name: 'Menu items', summary: 'Pricing and availability.' },
  store_info: { name: 'Stores', summary: 'Addresses and hours.' },
  pos_order: { name: 'POS orders', summary: 'Shifts and tenders.' },
  fb_inventory: { name: 'Ingredient stock', summary: 'Safety stock by SKU.' },
  fb_purchase: { name: 'Store purchasing', summary: 'Vendor deliveries.' },
  member_mgmt: { name: 'Loyalty members', summary: 'Tiers and points.' },
  fb_report: { name: 'Store reporting', summary: 'Daily sales and margin.' },

  // crm
  crm_account: { name: 'Accounts', summary: 'Tiers and owners.' },
  crm_followup: { name: 'Follow-ups', summary: 'Visit notes.' },
  crm_opportunity: { name: 'Opportunities', summary: 'Pipeline stages and amounts.' },
  crm_contract: { name: 'Contracts', summary: 'Deal value and payment plan.' },
  crm_callback: { name: 'Callbacks', summary: 'Satisfaction follow-ups.' },
  crm_lead: { name: 'Leads', summary: 'Sources and conversion.' },

  // oa
  oa_notice: { name: 'Announcements', summary: 'Read receipts.' },
  oa_approval: { name: 'Approval templates', summary: 'Workflow definitions.' },
  oa_meeting: { name: 'Meetings', summary: 'Room booking.' },
  oa_task: { name: 'Tasks', summary: 'Owners and due dates.' },
  seal_request: { name: 'Seal requests', summary: 'Stamp counts.' },
  asset_request: { name: 'Asset requests', summary: 'Check-out and return.' },
  work_report: { name: 'Reports', summary: 'Daily / weekly submissions.' },

  // manufacturing
  work_order: { name: 'Work orders', summary: 'Shop-floor reporting.' },
  bom: { name: 'BOM', summary: 'Bill of materials versions.' },
  routing: { name: 'Routings', summary: 'Standard labor times.' },
  qc_record: { name: 'Quality checks', summary: 'Sampling and defects.' },
  equipment_maint: { name: 'Equipment maintenance', summary: 'Maintenance plans.' },
  mrp: { name: 'Material requirements', summary: 'Net requirements.' },

  // government
  gov_guide: { name: 'Service guide', summary: 'Materials checklist.' },
  gov_queue: { name: 'Queue tickets', summary: 'Lobby queueing.' },
  license_mgmt: { name: 'Licenses', summary: 'Expiry reminders.' },
  petition: { name: 'Petitions', summary: 'Case routing.' },
  grid_event: { name: 'Grid incidents', summary: 'Field reports.' },
  policy_publish: { name: 'Policy releases', summary: 'Interpretations and files.' },

  // it_service
  ticket: { name: 'Service tickets', summary: 'Priority and SLA.' },
  change_mgmt: { name: 'Change requests', summary: 'Rollback plans.' },
  cmdb_ci: { name: 'Configuration items', summary: 'CI attributes.' },
  release_record: { name: 'Releases', summary: 'Version and environment.' },
  incident: { name: 'Incidents', summary: 'Postmortems.' },
  kb_article: { name: 'Knowledge base', summary: 'Articles and feedback.' }
}
