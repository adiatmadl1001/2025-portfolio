import user_image from './user-image.png';
import user_pic from './user-pic.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_adit from './Logo-Adiatma.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import profile_pic from './profile-pic.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

export const assets = {
    user_image,
    user_pic,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_adit,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    profile_pic,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

export const profile = {
    name: 'Adiatma Dewa Laksana',
    role: 'IT Application Developer',
    location: 'Bekasi, Indonesia',
    email: 'adiatmalaksana30@gmail.com',
    linkedin: 'https://www.linkedin.com/in/adiatmadl/',
    phone: '+62 821 9370 4228',
    // wa.me needs the number in international format, digits only
    whatsapp: '6282193704228',
    whatsappMessage: 'Hai, saya tertarik dengan CV Anda. Bisakah kita berdiskusi?',
    summary: 'IT Application Development professional with 2+ years of hands-on experience developing and maintaining internal business applications, ERP systems, and system integrations within a heavy manufacturing enterprise environment. Skilled in software development, database administration, and IoT digitalization initiatives, with a track record of delivering 5+ production systems integrated with SAP ERP across vendor management, logistics, and real-time monitoring workflows.',
}

export const experienceData = [
    {
        company: 'PT Mekar Armada Jaya (New Armada Group)',
        role: 'IT Digitalization & System Improvement Specialist',
        location: 'Bekasi, Indonesia',
        period: 'March 2024 – Present',
        points: [
            'Developed and maintained a Supplier/Vendor Invoice Submission Portal (MSPIN) integrated with SAP, with custom ABAP Z Function Modules exposing SAP MM data — automating purchasing workflows for 200+ active suppliers and cutting invoice submission cycle time by an estimated 40%.',
            'Built ABAP interface programs for the SAP MM module and new modules for an Export Delivery Guarantee web application, eliminating 100% of paper-based documentation across 3+ logistics workflows.',
            'Designed and optimized MySQL database structures for an Accuracy Dashboard tracking production quality across 12+ production lines from 7 customers.',
            'Developed RESTful APIs for shared services and PLC monitoring of welding robots, reducing equipment downtime detection time by an estimated 30%.',
            'Tested, troubleshot and maintained 5+ production applications, supported deployments and releases, and managed user access for production floor monitoring tools.',
        ],
    },
]

export const projectData = [
    {
        title: 'Supplier Invoice Portal – MSPIN',
        stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'SAP ERP', 'ABAP'],
        description: 'Vendor-facing invoice submission portal backed by custom ABAP Z Function Modules on SAP MM tables (MARA, MAKT), supporting purchasing workflows for 200+ suppliers.',
    },
    {
        title: 'AI Camera Inspection System',
        stack: ['Keyence Vision', 'Python', 'REST API', 'Web Integration'],
        description: 'Automated defect detection for manufacturing production with a web monitoring dashboard, reducing human error by an estimated 35% across 1,000+ daily inspections.',
    },
    {
        title: 'Andon TPM – Real-Time Equipment Monitor',
        stack: ['Laravel', 'CodeIgniter', 'JavaScript', 'MySQL'],
        description: 'Real-time monitoring application connected to PLC hardware on 12 production machines, with live sensor data processing and alert visualization.',
    },
    {
        title: 'OCR Meter Automation',
        stack: ['Python', 'OpenCV', 'Pytesseract', 'ESP32-CAM', 'Arduino'],
        description: 'End-to-end IoT pipeline that captures electricity meter images and reads them with OCR, eliminating manual data entry. Also my final project at PENS.',
    },
]

export const achievementData = [
    {
        title: '1st Place — Quality Control Circle (QCC), Astra Supplier Club',
        detail: 'Kelapa Gading, 2025 · Represented PT Mekar Armada Jaya among Astra Daihatsu Motor suppliers across Indonesia, applying PDCA and the QC Story framework.',
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Business applications', description: 'Internal web applications built with Laravel, CodeIgniter, React and Next.js — from design to deployment and maintenance.' },
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'SAP ERP integration', description: 'ABAP Z Function Modules and interface programs that connect web apps with SAP MM data.' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'APIs & databases', description: 'RESTful APIs, JSON integrations and MySQL database design, migrations, stored procedures and tuning.' },
    { icon: assets.mobile_icon, title: 'IoT & digitalization', description: 'PLC monitoring, ESP32-CAM/Arduino and computer vision solutions for the production floor.' },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'PHP, JavaScript, Python, HTML5, CSS3' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Informatics Engineering, PENS (2023) · GPA 3.51' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: '5+ production systems integrated with SAP ERP' }
];

export const skillGroups = [
    { title: 'Frameworks', items: ['Laravel', 'CodeIgniter', 'ReactJS', 'Next.js', 'Bootstrap'] },
    { title: 'Databases', items: ['MySQL', 'SQL', 'Stored procedures', 'Migrations'] },
    { title: 'Tools & integration', items: ['RESTful API', 'JSON', 'SAP ERP', 'Git', 'OpenCV', 'Pytesseract', 'Keyence Vision', 'ESP32-CAM', 'Arduino', 'Draw.io'] },
];
