"""
Generate Review-2 Presentation for Food Share Project
"""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
import os

# ── Paths ──
BASE = os.path.dirname(os.path.abspath(__file__))
SS_DIR = os.path.join(BASE, "screenshots")
OUT_PATH = os.path.join(BASE, "Review2_FoodShare.pptx")

# ── Colors ──
BG_DARK   = RGBColor(0x0F, 0x0F, 0x17)
BG_CARD   = RGBColor(0x18, 0x18, 0x24)
BG_ACCENT = RGBColor(0x1E, 0x1E, 0x2E)
CLR_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
CLR_LIGHT = RGBColor(0xCB, 0xCB, 0xD6)
CLR_MUTED = RGBColor(0x8B, 0x8B, 0x9B)
CLR_PRIMARY = RGBColor(0x81, 0x8C, 0xF8)    # Indigo
CLR_SECONDARY = RGBColor(0xF4, 0x72, 0xB6)  # Pink
CLR_GREEN = RGBColor(0x34, 0xD3, 0x99)       # Green
CLR_ORANGE = RGBColor(0xFB, 0xBF, 0x24)      # Orange/Yellow
CLR_COMPLETED = RGBColor(0x60, 0xA5, 0xFA)   # Blue
CLR_RED = RGBColor(0xEF, 0x53, 0x50)

SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)

prs = Presentation()
prs.slide_width = SLIDE_W
prs.slide_height = SLIDE_H

# ── Helpers ──
def add_bg(slide, color=BG_DARK):
    """Fill slide background with solid color."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_shape_rect(slide, left, top, width, height, fill_color=BG_CARD, border_color=None, corner_radius=None):
    """Add a rounded rectangle shape."""
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if border_color:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(1)
    else:
        shape.line.fill.background()
    return shape

def add_text_box(slide, text, left, top, width, height,
                 font_size=18, color=CLR_WHITE, bold=False, align=PP_ALIGN.LEFT,
                 font_name="Segoe UI"):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.color.rgb = color
    p.font.bold = bold
    p.font.name = font_name
    p.alignment = align
    return txBox

def add_gradient_line(slide, top, left=Inches(0.5), width=Inches(12.3)):
    """Add a horizontal accent line."""
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, Pt(3))
    line.fill.solid()
    line.fill.fore_color.rgb = CLR_PRIMARY
    line.line.fill.background()
    return line

def add_bullet_list(slide, items, left, top, width, height, font_size=14, color=CLR_LIGHT):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, item in enumerate(items):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = item
        p.font.size = Pt(font_size)
        p.font.color.rgb = color
        p.font.name = "Segoe UI"
        p.space_after = Pt(4)
        p.level = 0
    return txBox

# ═══════════════════════════════════════════════════════
# SLIDE 1 — Title Slide
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])  # blank
add_bg(slide)

# Decorative accent bar at top
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), SLIDE_W, Pt(6))
bar.fill.solid()
bar.fill.fore_color.rgb = CLR_PRIMARY
bar.line.fill.background()

# Emoji icon
add_text_box(slide, "🍲", Inches(5.5), Inches(1.2), Inches(2.3), Inches(1),
             font_size=60, align=PP_ALIGN.CENTER)

# Title
add_text_box(slide, "Food Share", Inches(1), Inches(2.2), Inches(11.3), Inches(0.9),
             font_size=48, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)

# Subtitle
add_text_box(slide, "Excess Food Redistribution Platform", Inches(1), Inches(3.0), Inches(11.3), Inches(0.6),
             font_size=24, color=CLR_PRIMARY, bold=False, align=PP_ALIGN.CENTER)

add_gradient_line(slide, Inches(3.7))

# Tagline
add_text_box(slide, "Connecting surplus food with those who need it most", 
             Inches(1), Inches(3.9), Inches(11.3), Inches(0.5),
             font_size=16, color=CLR_MUTED, align=PP_ALIGN.CENTER)

# Team members card
card = add_shape_rect(slide, Inches(2.5), Inches(4.6), Inches(8.3), Inches(2.2), BG_CARD, CLR_PRIMARY)

members = [
    ("RA2312704010024", "ARMAAN H"),
    ("RA2312704010054", "DEVNADAN DEEPU"),
    ("RA2312704010065", "PRAGADESSH WARAN"),
]

add_text_box(slide, "👥  Team Members", Inches(2.8), Inches(4.75), Inches(7.7), Inches(0.4),
             font_size=16, color=CLR_PRIMARY, bold=True, align=PP_ALIGN.CENTER)

y = Inches(5.2)
for reg, name in members:
    add_text_box(slide, f"{reg}  —  {name}", Inches(2.8), y, Inches(7.7), Inches(0.35),
                 font_size=15, color=CLR_LIGHT, align=PP_ALIGN.CENTER)
    y += Inches(0.38)

# ═══════════════════════════════════════════════════════
# SLIDE 2 — Review-2: 50% Completion
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "Review — 2", Inches(1), Inches(1.5), Inches(11.3), Inches(1),
             font_size=52, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)

add_gradient_line(slide, Inches(2.7))

add_text_box(slide, "Project Milestone", Inches(1), Inches(3.0), Inches(11.3), Inches(0.5),
             font_size=20, color=CLR_MUTED, align=PP_ALIGN.CENTER)

# Progress bar background
pb_bg = add_shape_rect(slide, Inches(3), Inches(3.8), Inches(7.3), Inches(0.6), RGBColor(0x25, 0x25, 0x35))
# Progress bar filled (70%)
pb_fill = add_shape_rect(slide, Inches(3), Inches(3.8), Inches(5.11), Inches(0.6), CLR_PRIMARY)

add_text_box(slide, "70% Frontend Completed", Inches(3), Inches(4.5), Inches(7.3), Inches(0.4),
             font_size=16, color=CLR_PRIMARY, bold=True, align=PP_ALIGN.CENTER)

# Key milestones
milestones_items = [
    "✅  All frontend pages & components built (Home, Donor, Org Dashboards)",
    "✅  State management with Context API + useReducer",
    "✅  Notification system with real-time updates",
    "⏳  Backend API integration — planned for Review 3",
    "⏳  User authentication — planned for Review 3",
]
add_bullet_list(slide, milestones_items, Inches(2.5), Inches(5.1), Inches(8.3), Inches(2),
                font_size=15, color=CLR_LIGHT)

# ═══════════════════════════════════════════════════════
# SLIDE 3 — Project Implementation Status Table
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "📊  Project Implementation Status", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.6),
             font_size=30, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)

add_gradient_line(slide, Inches(0.95))

# Table
rows = 11  # header + 10 modules
cols = 5
table_shape = slide.shapes.add_table(rows, cols, Inches(0.4), Inches(1.2), Inches(12.5), Inches(5.8))
table = table_shape.table

# Column widths
col_widths = [Inches(0.6), Inches(3.0), Inches(3.5), Inches(2.2), Inches(3.2)]
for i, w in enumerate(col_widths):
    table.columns[i].width = w

headers = ["S.No", "Module / Feature", "Planned Features", "Status", "Remarks"]
data = [
    ["1", "Home Page / Landing", "Hero section, How-it-works,\nRole selection, Live stats", "✅ Completed", "Fully functional with animations"],
    ["2", "Navbar & Navigation", "Multi-page routing, Active links,\nNotification bell", "✅ Completed", "React Router integrated"],
    ["3", "Donor Dashboard", "Food posting form, Posted food\nlist, Success notifications", "✅ Completed", "Class component (DonorForm)"],
    ["4", "Organization Dashboard", "Browse food, Search & filter,\nAccept/Complete pickups", "✅ Completed", "useContext, useRef, useState"],
    ["5", "Food Card Component", "Status badges, Time-ago display,\nAction buttons", "✅ Completed", "Reusable class component"],
    ["6", "Notification System", "Real-time notifications,\nUnread count, Mark-as-read", "✅ Completed", "useState + useEffect hooks"],
    ["7", "State Management", "Global state, CRUD dispatch,\nNotification management", "✅ Completed", "Context API + useReducer"],
    ["8", "User Authentication", "Login, Signup,\nRole-based access", "❌ Not Started", "Planned for next phase"],
    ["9", "Backend API Integration", "REST API, Express/MongoDB,\nPersistent data", "❌ Not Started", "Backend logic pending"],
    ["10", "Containerization (Docker)", "Dockerfile, Docker Compose", "🔄 50% Done", "Dockerfile exists"],
]

# Style header
for ci, h in enumerate(headers):
    cell = table.cell(0, ci)
    cell.text = h
    for para in cell.text_frame.paragraphs:
        para.font.size = Pt(12)
        para.font.bold = True
        para.font.color.rgb = CLR_WHITE
        para.font.name = "Segoe UI"
        para.alignment = PP_ALIGN.CENTER
    cell.fill.solid()
    cell.fill.fore_color.rgb = RGBColor(0x4C, 0x50, 0x8A)  # dark indigo

# Style data rows
for ri, row_data in enumerate(data):
    for ci, val in enumerate(row_data):
        cell = table.cell(ri + 1, ci)
        cell.text = val
        for para in cell.text_frame.paragraphs:
            para.font.size = Pt(10)
            para.font.color.rgb = CLR_LIGHT
            para.font.name = "Segoe UI"
            if ci == 0:
                para.alignment = PP_ALIGN.CENTER
        # Alternate row colors
        cell.fill.solid()
        cell.fill.fore_color.rgb = BG_CARD if ri % 2 == 0 else BG_ACCENT

    # Color the status column
    status_cell = table.cell(ri + 1, 3)
    for para in status_cell.text_frame.paragraphs:
        para.alignment = PP_ALIGN.CENTER
        if "Completed" in row_data[3]:
            para.font.color.rgb = CLR_GREEN
        elif "Not Started" in row_data[3]:
            para.font.color.rgb = CLR_RED
        elif "50%" in row_data[3]:
            para.font.color.rgb = CLR_ORANGE

# ═══════════════════════════════════════════════════════
# SLIDE 4 — Front-End Module 1: Home Page
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "Front-End Modules", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

add_text_box(slide, "🏠  Component 1 — Home Page  (Home.jsx)", Inches(0.5), Inches(1.1), Inches(12.3), Inches(0.5),
             font_size=22, color=CLR_PRIMARY, bold=True)

features = [
    "•  Hero section with animated gradient text — \"Share Food, Spread Hope\"",
    "•  Badge: 🌱 Open Source Initiative",
    "•  Live statistics: Total Posts, Available Now, Completed",
    "•  \"How It Works\" — 3-step animated card layout",
    "•  Role selection cards (Donor / Organization) with hover effects",
    "•  Responsive grid layout with CSS keyframe animations",
    "•  React Router <Link> navigation to dashboards",
    "•  useFoodContext() hook for real-time stats",
]
add_bullet_list(slide, features, Inches(0.7), Inches(1.7), Inches(5.5), Inches(3.5),
                font_size=13, color=CLR_LIGHT)

# Key React features used
card = add_shape_rect(slide, Inches(0.7), Inches(5.3), Inches(5.5), Inches(1.5), BG_ACCENT, CLR_PRIMARY)
add_text_box(slide, "⚛️  React Features Used:", Inches(0.9), Inches(5.4), Inches(5), Inches(0.3),
             font_size=12, color=CLR_PRIMARY, bold=True)
add_bullet_list(slide, [
    "•  Functional Component with Hooks",
    "•  useFoodContext (Custom Hook)",
    "•  Array.filter() for computed stats",
    "•  react-router-dom <Link>",
], Inches(0.9), Inches(5.8), Inches(5), Inches(1), font_size=11, color=CLR_LIGHT)

# Screenshot
ss_path = os.path.join(SS_DIR, "home_hero.png")
if os.path.exists(ss_path):
    slide.shapes.add_picture(ss_path, Inches(6.8), Inches(1.1), Inches(6), Inches(3.37))

ss_path2 = os.path.join(SS_DIR, "home_howitworks.png")
if os.path.exists(ss_path2):
    slide.shapes.add_picture(ss_path2, Inches(6.8), Inches(4.6), Inches(6), Inches(2.6))

# ═══════════════════════════════════════════════════════
# SLIDE 5 — Front-End Module 2: Donor Dashboard
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "Front-End Modules", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

add_text_box(slide, "🤝  Component 2 — Donor Dashboard  (DonorDashboard.jsx + DonorForm.jsx)",
             Inches(0.5), Inches(1.1), Inches(12.3), Inches(0.5),
             font_size=22, color=CLR_SECONDARY, bold=True)

features = [
    "•  DonorForm — Class Component with controlled inputs (this.state)",
    "•  Form fields: Food Name, Quantity, Donor Name, Location, Expiry Time, Description",
    "•  Client-side validation with inline error messages",
    "•  Success toast notification on form submission",
    "•  Posted food list rendered as FoodCard grid",
    "•  Dashboard grid layout — Form on left, Posts on right",
    "•  Empty state UI when no food is posted",
    "•  Animated card entrance with CSS delays",
]
add_bullet_list(slide, features, Inches(0.7), Inches(1.7), Inches(5.5), Inches(3.5),
                font_size=13, color=CLR_LIGHT)

# Key React features
card = add_shape_rect(slide, Inches(0.7), Inches(5.3), Inches(5.5), Inches(1.5), BG_ACCENT, CLR_SECONDARY)
add_text_box(slide, "⚛️  React Features Used:", Inches(0.9), Inches(5.4), Inches(5), Inches(0.3),
             font_size=12, color=CLR_SECONDARY, bold=True)
add_bullet_list(slide, [
    "•  Class Component with State (this.state, this.setState)",
    "•  Event handling (this.handleChange, this.handleSubmit)",
    "•  Constructor binding (this.method.bind(this))",
    "•  Props: onSubmit callback from parent",
], Inches(0.9), Inches(5.8), Inches(5), Inches(1), font_size=11, color=CLR_LIGHT)

# Screenshots
ss_path = os.path.join(SS_DIR, "donor_dashboard.png")
if os.path.exists(ss_path):
    slide.shapes.add_picture(ss_path, Inches(6.8), Inches(1.1), Inches(6), Inches(3.37))

ss_path2 = os.path.join(SS_DIR, "donor_posts.png")
if os.path.exists(ss_path2):
    slide.shapes.add_picture(ss_path2, Inches(6.8), Inches(4.6), Inches(6), Inches(2.6))

# ═══════════════════════════════════════════════════════
# SLIDE 6 — Front-End Module 3: Organization Dashboard
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "Front-End Modules", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

add_text_box(slide, "🏢  Component 3 — Organization Dashboard  (OrgDashboard.jsx)",
             Inches(0.5), Inches(1.1), Inches(12.3), Inches(0.5),
             font_size=22, color=CLR_GREEN, bold=True)

features = [
    "•  Search bar with useRef auto-focus on mount",
    "•  Filter tabs: All / Available / Accepted / Completed (with counts)",
    "•  Dynamic food card grid with status-based actions",
    "•  \"Request Pickup\" button for available food posts",
    "•  \"Mark Completed\" button for accepted pickups",
    "•  Toast notifications for accept/complete actions",
    "•  Real-time unread notification count display",
    "•  Combined search + filter logic on posts array",
]
add_bullet_list(slide, features, Inches(0.7), Inches(1.7), Inches(5.5), Inches(3.5),
                font_size=13, color=CLR_LIGHT)

# Key React features
card = add_shape_rect(slide, Inches(0.7), Inches(5.3), Inches(5.5), Inches(1.5), BG_ACCENT, CLR_GREEN)
add_text_box(slide, "⚛️  React Features Used:", Inches(0.9), Inches(5.4), Inches(5), Inches(0.3),
             font_size=12, color=CLR_GREEN, bold=True)
add_bullet_list(slide, [
    "•  useContext — Read global food state from FoodContext",
    "•  useRef — Auto-focus search input on mount",
    "•  useState — Filter selection, search query, toast state",
    "•  useReducer — (in FoodContext) manages accepted requests",
], Inches(0.9), Inches(5.8), Inches(5), Inches(1), font_size=11, color=CLR_LIGHT)

# Screenshots
ss_path = os.path.join(SS_DIR, "org_dashboard.png")
if os.path.exists(ss_path):
    slide.shapes.add_picture(ss_path, Inches(6.8), Inches(1.1), Inches(6), Inches(3.37))

ss_path2 = os.path.join(SS_DIR, "org_foodcards.png")
if os.path.exists(ss_path2):
    slide.shapes.add_picture(ss_path2, Inches(6.8), Inches(4.6), Inches(6), Inches(2.6))

# ═══════════════════════════════════════════════════════
# SLIDE 7 — Front-End Module 4: Shared Components
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "Front-End Modules", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

add_text_box(slide, "🧩  Component 4 — Shared Components",
             Inches(0.5), Inches(1.1), Inches(12.3), Inches(0.5),
             font_size=22, color=CLR_ORANGE, bold=True)

# Navbar card
card1 = add_shape_rect(slide, Inches(0.5), Inches(1.8), Inches(5.8), Inches(2.2), BG_CARD, CLR_PRIMARY)
add_text_box(slide, "🧭  Navbar.jsx", Inches(0.7), Inches(1.85), Inches(5.4), Inches(0.35),
             font_size=15, color=CLR_PRIMARY, bold=True)
add_bullet_list(slide, [
    "•  Active link highlighting with useLocation()",
    "•  Notification bell with unread badge count",
    "•  NotificationPanel toggle with useState",
    "•  Responsive navigation bar",
], Inches(0.7), Inches(2.25), Inches(5.4), Inches(1.6), font_size=11, color=CLR_LIGHT)

# FoodCard card
card2 = add_shape_rect(slide, Inches(6.8), Inches(1.8), Inches(6), Inches(2.2), BG_CARD, CLR_SECONDARY)
add_text_box(slide, "🃏  FoodCard.jsx (Class Component)", Inches(7), Inches(1.85), Inches(5.6), Inches(0.35),
             font_size=15, color=CLR_SECONDARY, bold=True)
add_bullet_list(slide, [
    "•  Status badges: Available, Pending, Accepted, Completed",
    "•  Time-ago display (getTimeAgo method)",
    "•  Action buttons: Request Pickup / Mark Completed",
    "•  Props-driven rendering (stateless class component)",
], Inches(7), Inches(2.25), Inches(5.6), Inches(1.6), font_size=11, color=CLR_LIGHT)

# NotificationPanel card
card3 = add_shape_rect(slide, Inches(0.5), Inches(4.2), Inches(5.8), Inches(2.3), BG_CARD, CLR_GREEN)
add_text_box(slide, "🔔  NotificationPanel.jsx", Inches(0.7), Inches(4.25), Inches(5.4), Inches(0.35),
             font_size=15, color=CLR_GREEN, bold=True)
add_bullet_list(slide, [
    "•  useState — local notification display state",
    "•  useEffect — sync from context, flash new indicator",
    "•  useEffect — mark as read when panel opens",
    "•  useEffect — Escape key to close panel",
    "•  Glassmorphism card styling",
], Inches(0.7), Inches(4.65), Inches(5.4), Inches(1.6), font_size=11, color=CLR_LIGHT)

# Footer + FoodContext card
card4 = add_shape_rect(slide, Inches(6.8), Inches(4.2), Inches(6), Inches(2.3), BG_CARD, CLR_ORANGE)
add_text_box(slide, "📦  FoodContext.jsx + Footer.jsx", Inches(7), Inches(4.25), Inches(5.6), Inches(0.35),
             font_size=15, color=CLR_ORANGE, bold=True)
add_bullet_list(slide, [
    "•  createContext + useReducer for global state",
    "•  Actions: ADD_POST, ACCEPT_POST, COMPLETE_POST",
    "•  MARK_NOTIFICATIONS_READ for notification mgmt",
    "•  Custom hook: useFoodContext()",
    "•  Footer with brand tagline & quick links",
], Inches(7), Inches(4.65), Inches(5.6), Inches(1.6), font_size=11, color=CLR_LIGHT)

# Screenshot (notification panel)
ss_path = os.path.join(SS_DIR, "notification_panel.png")
if os.path.exists(ss_path):
    slide.shapes.add_picture(ss_path, Inches(3.5), Inches(6.6), Inches(3), Inches(0.85))

# ═══════════════════════════════════════════════════════
# SLIDE 8 — UI/UX Screenshots & Demo: Home
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "🖥️  UI/UX Screenshots & Demo", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

add_text_box(slide, "Home Page — Hero & How It Works", Inches(0.5), Inches(1.0), Inches(12.3), Inches(0.4),
             font_size=18, color=CLR_PRIMARY, bold=True, align=PP_ALIGN.CENTER)

ss1 = os.path.join(SS_DIR, "home_hero.png")
ss2 = os.path.join(SS_DIR, "home_howitworks.png")
if os.path.exists(ss1):
    slide.shapes.add_picture(ss1, Inches(0.4), Inches(1.5), Inches(6.2), Inches(3.49))
if os.path.exists(ss2):
    slide.shapes.add_picture(ss2, Inches(6.8), Inches(1.5), Inches(6.2), Inches(3.49))

# Navigation details
add_text_box(slide, "Navigation Flow:", Inches(0.5), Inches(5.2), Inches(12.3), Inches(0.3),
             font_size=14, color=CLR_ORANGE, bold=True)
nav_details = [
    "Route: /  →  Home Page  |  Route: /donor  →  Donor Dashboard  |  Route: /organization  →  Organization Dashboard",
    "Navigation: Navbar links with active state highlighting  |  Notification bell toggles NotificationPanel dropdown",
]
add_bullet_list(slide, nav_details, Inches(0.5), Inches(5.5), Inches(12.3), Inches(1), font_size=12, color=CLR_LIGHT)

# ═══════════════════════════════════════════════════════
# SLIDE 9 — UI/UX Screenshots: Donor + Organization
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "🖥️  UI/UX Screenshots & Demo", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

# Donor screenshot
add_text_box(slide, "Donor Dashboard", Inches(0.4), Inches(1.0), Inches(6.2), Inches(0.35),
             font_size=16, color=CLR_SECONDARY, bold=True, align=PP_ALIGN.CENTER)
ss_donor = os.path.join(SS_DIR, "donor_dashboard.png")
if os.path.exists(ss_donor):
    slide.shapes.add_picture(ss_donor, Inches(0.4), Inches(1.4), Inches(6.2), Inches(3.49))

# Org screenshot
add_text_box(slide, "Organization Dashboard", Inches(6.8), Inches(1.0), Inches(6.2), Inches(0.35),
             font_size=16, color=CLR_GREEN, bold=True, align=PP_ALIGN.CENTER)
ss_org = os.path.join(SS_DIR, "org_dashboard.png")
if os.path.exists(ss_org):
    slide.shapes.add_picture(ss_org, Inches(6.8), Inches(1.4), Inches(6.2), Inches(3.49))

# Donor posts
add_text_box(slide, "Donor — Posted Food", Inches(0.4), Inches(5.0), Inches(6.2), Inches(0.35),
             font_size=14, color=CLR_SECONDARY, bold=True, align=PP_ALIGN.CENTER)
ss_dp = os.path.join(SS_DIR, "donor_posts.png")
if os.path.exists(ss_dp):
    slide.shapes.add_picture(ss_dp, Inches(0.4), Inches(5.4), Inches(6.2), Inches(1.8))

# Org food cards
add_text_box(slide, "Organization — Food Cards", Inches(6.8), Inches(5.0), Inches(6.2), Inches(0.35),
             font_size=14, color=CLR_GREEN, bold=True, align=PP_ALIGN.CENTER)
ss_oc = os.path.join(SS_DIR, "org_foodcards.png")
if os.path.exists(ss_oc):
    slide.shapes.add_picture(ss_oc, Inches(6.8), Inches(5.4), Inches(6.2), Inches(1.8))

# ═══════════════════════════════════════════════════════
# SLIDE 10 — UI/UX: Notification Panel
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "🖥️  UI/UX Screenshots & Demo", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

add_text_box(slide, "🔔  Notification Panel — Real-time Updates", Inches(0.5), Inches(1.0), Inches(12.3), Inches(0.4),
             font_size=20, color=CLR_GREEN, bold=True, align=PP_ALIGN.CENTER)

ss_notif = os.path.join(SS_DIR, "notification_panel.png")
if os.path.exists(ss_notif):
    slide.shapes.add_picture(ss_notif, Inches(2), Inches(1.6), Inches(9.3), Inches(5.23))

# ═══════════════════════════════════════════════════════
# SLIDE 11 — Tech Stack & Architecture
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "⚙️  Tech Stack & Architecture", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

# Frontend card
card = add_shape_rect(slide, Inches(0.5), Inches(1.2), Inches(3.8), Inches(3.5), BG_CARD, CLR_PRIMARY)
add_text_box(slide, "Frontend", Inches(0.7), Inches(1.3), Inches(3.4), Inches(0.35),
             font_size=18, color=CLR_PRIMARY, bold=True, align=PP_ALIGN.CENTER)
add_bullet_list(slide, [
    "•  React 18.3.1",
    "•  React Router DOM 6.28",
    "•  Vite 6.0.1 (Build tool)",
    "•  Vanilla CSS (Custom)",
    "•  Context API + useReducer",
], Inches(0.7), Inches(1.75), Inches(3.4), Inches(2.5), font_size=13, color=CLR_LIGHT)

# State Management card
card = add_shape_rect(slide, Inches(4.7), Inches(1.2), Inches(3.8), Inches(3.5), BG_CARD, CLR_GREEN)
add_text_box(slide, "State Management", Inches(4.9), Inches(1.3), Inches(3.4), Inches(0.35),
             font_size=18, color=CLR_GREEN, bold=True, align=PP_ALIGN.CENTER)
add_bullet_list(slide, [
    "•  FoodContext (Global Store)",
    "•  useReducer (State Updates)",
    "•  useContext (Consumption)",
    "•  useCallback (Memoized Actions)",
    "•  Custom Hook: useFoodContext()",
], Inches(4.9), Inches(1.75), Inches(3.4), Inches(2.5), font_size=13, color=CLR_LIGHT)

# Component Architecture card
card = add_shape_rect(slide, Inches(8.9), Inches(1.2), Inches(4), Inches(3.5), BG_CARD, CLR_SECONDARY)
add_text_box(slide, "Component Architecture", Inches(9.1), Inches(1.3), Inches(3.6), Inches(0.35),
             font_size=18, color=CLR_SECONDARY, bold=True, align=PP_ALIGN.CENTER)
add_bullet_list(slide, [
    "•  3 Pages (Home, Donor, Org)",
    "•  5 Components (reusable)",
    "•  Class + Functional components",
    "•  Props for data flow down",
    "•  Context for shared state",
], Inches(9.1), Inches(1.75), Inches(3.6), Inches(2.5), font_size=13, color=CLR_LIGHT)

# Key Hooks Used card
card = add_shape_rect(slide, Inches(0.5), Inches(5.0), Inches(12.3), Inches(2.2), BG_ACCENT, CLR_ORANGE)
add_text_box(slide, "🪝  React Hooks Used in the Project", Inches(0.7), Inches(5.1), Inches(11.9), Inches(0.35),
             font_size=16, color=CLR_ORANGE, bold=True, align=PP_ALIGN.CENTER)

hooks = [
    "useState  — Manage local component state (filters, search, toasts, form fields)",
    "useEffect  — Side effects: sync data, auto-focus, keyboard events, timers",
    "useContext  — Read global FoodContext state in any component",
    "useReducer  — Complex state transitions (ADD_POST, ACCEPT_POST, COMPLETE_POST, MARK_READ)",
    "useCallback  — Memoize action creators (addPost, acceptPost, completePost)",
    "useRef  — Auto-focus search input on OrgDashboard mount",
]
y = Inches(5.55)
for hook in hooks:
    name, desc = hook.split("  — ", 1)
    txBox = slide.shapes.add_textbox(Inches(0.9), y, Inches(11.5), Inches(0.28))
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    run1 = p.add_run()
    run1.text = f"•  {name}"
    run1.font.size = Pt(11)
    run1.font.color.rgb = CLR_PRIMARY
    run1.font.bold = True
    run1.font.name = "Segoe UI"
    run2 = p.add_run()
    run2.text = f"  — {desc}"
    run2.font.size = Pt(11)
    run2.font.color.rgb = CLR_LIGHT
    run2.font.name = "Segoe UI"
    y += Inches(0.27)

# ═══════════════════════════════════════════════════════
# SLIDE 12 — Future Work / Next Steps
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "🚀  Next Steps — Review 3 Goals", Inches(0.5), Inches(0.3), Inches(12.3), Inches(0.5),
             font_size=28, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)
add_gradient_line(slide, Inches(0.85))

# Cards for next steps
next_steps = [
    ("🔐", "User Authentication", "Implement Login/Signup with JWT authentication, role-based access control for Donors and Organizations", CLR_PRIMARY),
    ("🗄️", "Backend API", "Build Express.js REST API with MongoDB for persistent data storage — CRUD endpoints for food posts", CLR_GREEN),
    ("🔗", "API Integration", "Connect React frontend to backend APIs — replace Context state with API calls (fetch/axios)", CLR_SECONDARY),
    ("🐳", "Docker Compose", "Complete containerization with docker-compose.yml for multi-service deployment (frontend + backend + DB)", CLR_ORANGE),
]

x_start = Inches(0.5)
card_w = Inches(2.95)
gap = Inches(0.15)

for i, (emoji, title, desc, color) in enumerate(next_steps):
    left = x_start + i * (card_w + gap)
    card = add_shape_rect(slide, left, Inches(1.3), card_w, Inches(4.5), BG_CARD, color)
    
    add_text_box(slide, emoji, left + Inches(0.2), Inches(1.5), card_w - Inches(0.4), Inches(0.6),
                 font_size=40, align=PP_ALIGN.CENTER)
    add_text_box(slide, title, left + Inches(0.2), Inches(2.2), card_w - Inches(0.4), Inches(0.4),
                 font_size=18, color=color, bold=True, align=PP_ALIGN.CENTER)
    add_text_box(slide, desc, left + Inches(0.3), Inches(2.8), card_w - Inches(0.6), Inches(2.5),
                 font_size=12, color=CLR_LIGHT, align=PP_ALIGN.CENTER)

# Timeline bar
add_text_box(slide, "📅  Target: Review 3 — Backend Integration + Authentication Complete",
             Inches(0.5), Inches(6.2), Inches(12.3), Inches(0.4),
             font_size=16, color=CLR_MUTED, align=PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════
# SLIDE 13 — Thank You
# ═══════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, "🍲", Inches(5.5), Inches(1.5), Inches(2.3), Inches(1),
             font_size=60, align=PP_ALIGN.CENTER)

add_text_box(slide, "Thank You!", Inches(1), Inches(2.8), Inches(11.3), Inches(0.8),
             font_size=48, color=CLR_WHITE, bold=True, align=PP_ALIGN.CENTER)

add_gradient_line(slide, Inches(3.8))

add_text_box(slide, "Food Share — Reducing Waste, Feeding Hope", Inches(1), Inches(4.1), Inches(11.3), Inches(0.5),
             font_size=20, color=CLR_PRIMARY, align=PP_ALIGN.CENTER)

add_text_box(slide, "Questions?", Inches(1), Inches(5.0), Inches(11.3), Inches(0.5),
             font_size=24, color=CLR_MUTED, align=PP_ALIGN.CENTER)

# Team
y = Inches(5.8)
for reg, name in members:
    add_text_box(slide, f"{name}  •  {reg}", Inches(1), y, Inches(11.3), Inches(0.3),
                 font_size=13, color=CLR_LIGHT, align=PP_ALIGN.CENTER)
    y += Inches(0.32)

# ═══════════════════════════════════════════════════════
# Save
# ═══════════════════════════════════════════════════════
prs.save(OUT_PATH)
print(f"\n[OK] Presentation saved to: {OUT_PATH}")
print(f"   Total slides: {len(prs.slides)}")
