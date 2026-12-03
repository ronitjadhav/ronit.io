/**
 * ============================================================
 * SITE CONFIGURATION
 * ============================================================
 * This is the central configuration file for the entire website.
 * To customize this site for your own use, update the values below.
 *
 * See CUSTOMIZATION.md in the project root for a detailed guide.
 * ============================================================
 */

import type { StaticImageData } from 'next/image';

import berthImage from '../media/berth.webp';
import checkmatesImage from '../media/checkmates.webp';
import digipinImage from '../media/digipin.webp';
import geonetworkUiImage from '../media/geonetwork-ui.webp';
import geoserverCloudMcpImage from '../media/geoservercloud-mcp.webp';
import geoserverManagerImage from '../media/geoserver-manager.webp';
import odoolingsImage from '../media/odoolings.webp';
import olBenchImage from '../media/olBench.webp';
import qgisHubImage from '../media/qgis-hub.webp';
import thinkhazardImage from '../media/thinkhazard.webp';

// ---------------------
// Personal Information
// ---------------------

export const siteConfig = {
  /** Your full name */
  name: 'Ronit Jadhav',

  /** Your job title / tagline shown in hero and SEO */
  jobTitle: 'Geospatial Developer & Software Engineer',

  /** Short bio displayed in the hero section */
  bio: "Based in Germany, I'm a Geospatial Developer and Software Engineer at Camptocamp. I build open-source GIS software, from web mapping apps to QGIS plugins and GeoServer tools. I love working with maps, data, and code.",

  /** Current employer, used in the JSON-LD schema */
  employer: 'Camptocamp',

  /** Your country / location */
  location: 'Germany',

  /** Greeting sequence for the hero typing animation ([text, delay, text, delay, ...]) */
  greetings: ['Hello!', 1000, 'Hola!', 1000, 'Bonjour!', 1000, 'Namaste!', 1000] as (
    string | number
  )[],

  /** Default color theme on first visit: 'light', 'dark', or 'system' */
  defaultTheme: 'light' as 'light' | 'dark' | 'system',
};

// ---------------------
// URLs & Social Links
// ---------------------

export const siteUrls = {
  /** Base URL of the deployed site (no trailing slash) */
  baseUrl: 'https://ronit.io',

  /** Your GitHub profile URL */
  github: 'https://github.com/ronitjadhav',

  /** Your LinkedIn profile URL */
  linkedin: 'https://www.linkedin.com/in/ronitjadhav/',

  /** Your Twitter/X handle (with @) — used in SEO meta tags */
  twitterHandle: '@ronitjadhav',

  /** Your blog URL (shown in navbar & footer) */
  blog: 'https://dev.to/ronitjadhav',
};

// ---------------------
// Navigation Links
// ---------------------

export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#journey', label: 'Journey' },
  { href: '#projects', label: 'Projects' },
  { href: siteUrls.blog, label: 'Blogs' },
];

// ---------------------
// Skills (Hero Marquee & Features Section)
// ---------------------

export interface Skill {
  /** Display name */
  text: string;
  /**
   * Icon identifier — one of the react-icons keys.
   * The component maps this string to an actual icon.
   * Supported values: 'SiArcgis', 'SiQgis', 'SiOpenlayers', 'SiLeaflet',
   * 'SiPython', 'SiJavascript', 'SiTypescript', 'SiAngular',
   * 'SiPostgresql', 'SiGit', 'SiDocker', 'SiKubernetes',
   * 'SiArgo', 'SiApacheairflow', 'SiOsgeo', 'SiOdoo'
   */
  icon: string;
}

export const skills: Skill[] = [
  { text: 'ArcGIS', icon: 'SiArcgis' },
  { text: 'QGIS', icon: 'SiQgis' },
  { text: 'Docker', icon: 'SiDocker' },
  { text: 'OpenLayers', icon: 'SiOpenlayers' },
  { text: 'Leaflet', icon: 'SiLeaflet' },
  { text: 'Kubernetes', icon: 'SiKubernetes' },
  { text: 'Argo CD', icon: 'SiArgo' },
  { text: 'Apache Airflow', icon: 'SiApacheairflow' },
  { text: 'GeoServer', icon: 'SiOsgeo' },
  { text: 'Python', icon: 'SiPython' },
  { text: 'Odoo', icon: 'SiOdoo' },
  { text: 'JavaScript', icon: 'SiJavascript' },
  { text: 'TypeScript', icon: 'SiTypescript' },
  { text: 'Angular', icon: 'SiAngular' },
  { text: 'PostGIS', icon: 'SiPostgresql' },
  { text: 'Version Control', icon: 'SiGit' },
];

// ---------------------
// Projects
// ---------------------

export interface Project {
  title: string;
  /** One line on the card, two at most */
  summary: string;
  /** The full story, shown under "Details" */
  description: string;
  /** List of technology names shown as badges */
  tech: string[];
  /** GitHub repository URL */
  github: string;
  /** Live demo, store or package page; leave out when there is none */
  live?: string;
  /** Optional blog post about the project, shown as a "Read post" button */
  post?: string;
  /** Thumbnail, imported from src/media/ at the top of this file */
  image: StaticImageData;
}

/** A smaller project: one line in a group's `more` list, with no card. */
export type MoreProject = Pick<Project, 'title' | 'summary' | 'github' | 'live'>;

export interface ProjectGroup {
  /** Heading above the cards; leave it out for one list with no headings */
  title?: string;
  /** One line beside the heading; shown only when there is a title */
  blurb?: string;
  /** The full cards */
  projects: Project[];
  /** Smaller projects, a line each, in a list that stays closed until opened */
  more?: MoreProject[];
}

/** The project cards, in groups. Groups and projects appear in the order listed. */
export const projectGroups: ProjectGroup[] = [
  {
    title: 'Featured projects',
    blurb: "Tools and apps I've built or contributed to",
    projects: [
      {
        title: 'GeoServer Manager',
        summary: 'Administer a GeoServer from inside QGIS',
        description:
          'A QGIS plugin to administer a GeoServer through its REST API: workspaces, stores, layers, styles, tile cache and settings. Publish layers from QGIS, or bring what the server has back as WMS, WFS or WMTS.',
        tech: ['Python', 'QGIS', 'PyQt', 'GeoServer', 'REST API'],
        github: 'https://github.com/ronitjadhav/qgis-geoserver-manager',
        live: 'https://plugins.qgis.org/plugins/geoserver_manager/',
        image: geoserverManagerImage,
      },
      {
        title: 'QGIS Hub Plugin',
        summary: 'Browse and add QGIS Hub resources without leaving QGIS',
        description:
          'Developed at Camptocamp with help from Ismail Sunni, this plugin allows QGIS users to easily browse and add resources from the QGIS Hub directly into their projects. It supports grid and list views, search, and filtering by resource type.',
        tech: ['Python', 'Qt', 'QGIS'],
        github: 'https://github.com/qgis/QGIS-Hub-Plugin',
        live: 'https://plugins.qgis.org/plugins/qgis_hub_plugin/',
        post: 'https://dev.to/ronitjadhav/qgis-hub-plugin-04-a-cleaner-ui-and-new-resource-types-3gcf',
        image: qgisHubImage,
      },
      {
        title: 'GeoServer MCP',
        summary: 'Run a GeoServer in plain language through LLM agents',
        description:
          'A MCP server that enables LLM agents to manage and administer GeoServer instances using natural language.',
        tech: ['Python', 'GeoServer', 'MCP', 'FastMCP', 'REST API', 'Docker'],
        github: 'https://github.com/ronitjadhav/geoservercloud-mcp',
        live: 'https://pypi.org/project/geoservercloud-mcp/',
        image: geoserverCloudMcpImage,
      },
      {
        title: 'ThinkHazard',
        summary: 'Natural hazard risk for any place, for the World Bank',
        description:
          'An open-source web tool developed for the World Bank and GFDRR. It enables project planners to assess natural hazard risks (like floods, earthquakes, and landslides) for any location and receive mitigation recommendations.',
        tech: ['Python', 'Pyramid', 'GeoPandas', 'Docker', 'Kubernetes'],
        github: 'https://github.com/GFDRR/thinkhazard',
        live: 'https://thinkhazard.org',
        image: thinkhazardImage,
      },
      {
        title: 'Geonetwork-UI',
        summary: 'Datahub, editor and map viewer for GeoNetwork catalogs',
        description:
          'A modern frontend suite for GeoNetwork catalogs. I contributed to the development and enhancement of the Datahub, Metadata Editor, and Map Viewer components.',
        tech: ['Angular', 'TypeScript', 'Tailwind CSS', 'Jest', 'Cypress'],
        github: 'https://github.com/geonetwork/geonetwork-ui',
        live: 'https://geonetwork-ui.labs.camptocamp.com/datahub',
        image: geonetworkUiImage,
      },
      {
        title: 'OpenLayers Benchmark',
        summary: 'Measures WebGL against Canvas rendering in OpenLayers',
        description:
          'Developed at Camptocamp as part of my internship, this project helps to benchmark the performance of WebGL and Canvas rendering in OpenLayers. It includes a variety of tests and visualizations to compare the rendering speed of different layers.',
        tech: ['OpenLayers', 'TypeScript'],
        github: 'https://github.com/openlayers/bench',
        live: 'https://openlayers.org/bench/',
        image: olBenchImage,
      },
    ],
  },
  {
    title: 'Side projects',
    blurb: 'Built for fun, to learn, and to solve my own problems',
    projects: [
      {
        title: 'Checkmates',
        summary: 'Pass-and-play chess for one phone or tablet',
        description:
          'A chess app for two people and one phone or tablet. There is no server and no account, and once installed it works offline. In face-to-face mode the pieces are drawn to look the same from both sides, so the board never turns and each player gets a panel facing them. Finished games go into scores kept on the device, with head-to-head records you can export and import.',
        tech: ['Vue', 'TypeScript', 'Vite', 'Tailwind CSS', 'PWA', 'chess.js'],
        github: 'https://github.com/ronitjadhav/checkmates',
        live: 'https://checkmates.ronit.io',
        image: checkmatesImage,
      },
      {
        title: 'Berth',
        summary: 'Docker containers, one click away in the GNOME top bar',
        description:
          'A GNOME Shell extension that puts Docker containers in the top bar, grouped by Compose project. Start, stop, read logs or open a shell without typing a docker command, and see which containers use an image before removing it.',
        tech: ['JavaScript', 'GNOME Shell', 'Docker'],
        github: 'https://github.com/ronitjadhav/berth',
        image: berthImage,
      },
      {
        title: 'Odoolings',
        summary: 'Learn Odoo 19 by building a real app, checked as you go',
        description:
          'A free, open-source Odoo 19 development tutorial that teaches by building one real app, with a rustlings-style CLI that checks your work.',
        tech: ['Python', 'Odoo', 'Next.js', 'Docker', 'PostgreSQL'],
        github: 'https://github.com/camptocamp/odoolings',
        live: 'https://camptocamp.github.io/odoolings/',
        image: odoolingsImage,
      },
      {
        title: 'Digipin',
        summary: "Find India's DIGIPIN digital address for any location",
        description:
          'Search for the DIGIPIN for your location. This app demonstrates how to use the Digital Postal Index Number (DIGIPIN) by the Department of Posts in India, aiming to simplify geo-coded addressing for public and private services.',
        tech: ['OpenLayers', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/ronitjadhav/digipin-openlayers',
        live: 'https://digipin.maplabs.tech',
        post: 'https://dev.to/ronitjadhav/discover-digipin-the-future-of-addressing-in-india-can',
        image: digipinImage,
      },
    ],
  },
];

// ---------------------
// Journey Timeline
// ---------------------

export interface TimelineEntry {
  id: number;
  title: string;
  date: string;
  description: string;
  /** [longitude, latitude] */
  location: [number, number];
  locationName: string;
  popupTitle: string;
  popupDescription: string;
}

export const timelineData: TimelineEntry[] = [
  {
    id: 1,
    title: 'Intern → Software Engineer @ Camptocamp',
    date: 'Oct 2023 - Present',
    description:
      'Started as an intern building the OpenLayers rendering benchmark, then stayed on as a Software Engineer. Building open-source geospatial software: Geonetwork-UI, QGIS plugins, GeoServer tooling, and custom GIS dashboards.',
    location: [13.427683548268714, 52.499819181584776],
    locationName: 'Berlin, Germany (Hybrid)',
    popupTitle: 'Camptocamp',
    popupDescription:
      'Became part of the open-source geospatial world, building geospatial solutions and exploring the power of QGIS.',
  },
  {
    id: 2,
    title: 'Software Engineering for Industrial Applications @ Hochschule Hof',
    date: '2022 - 2024',
    description:
      'Diving deep into advanced programming, software engineering, and IoT, while focusing on Industry 4.0. Gaining expertise in applied cloud computing, non-relational databases, and spatial technologies to bridge software and the real world.',
    location: [11.941048555260455, 50.325469419408954],
    locationName: 'Hof, Germany',
    popupTitle: 'Hochschule Hof',
    popupDescription:
      'Expanding my skillset in software engineering, focusing on Industry 4.0, cloud computing, and real-world applications.',
  },
  {
    id: 3,
    title: 'GIS Developer @ Gistec',
    date: '2019 - 2022',
    description:
      'Joined Gistec to create custom geoprocessing tools, work with ArcGIS Enterprise, and develop web mapping apps with Esri tech. Basically, a geospatial problem-solver.',
    location: [78.39265742273773, 17.489373568497363],
    locationName: 'Hyderabad, India',
    popupTitle: 'Gistec',
    popupDescription:
      'Built mapping tools and apps while mastering Python (ArcPy), ArcGIS Server, and the Esri stack.',
  },
  {
    id: 4,
    title: 'Student Intern @ University of Cologne',
    date: '2019',
    description:
      'Interned at the University of Cologne, applying GIS and spatial analysis to hydrological modeling with ArcSWAT for the Mula-Mutha river. Automated tasks using Python and supported geospatial research for water resources.',
    location: [6.936245553273681, 50.92747527039799],
    locationName: 'Cologne, Germany',
    popupTitle: 'University of Cologne',
    popupDescription:
      "Leveraged GIS and spatial data to contribute to water flux modeling and the SWAT tool's application in India.",
  },
  {
    id: 5,
    title: 'M.Sc. in Geoinformatics: The Spatial Awakening',
    date: '2017 - 2019',
    description:
      'Learned to wield GIS, remote sensing, and code like a spatial wizard. Maps and code—what could go wrong?',
    location: [73.85215058309475, 18.460275536163216],
    locationName: 'Pune, India',
    popupTitle: 'BVIEER',
    popupDescription:
      'Where I discovered that geography is more than just knowing where places are.',
  },
];

// ---------------------
// SEO & Metadata
// ---------------------

export const seoConfig = {
  /** Default page title */
  title: 'Ronit Jadhav - Geospatial Developer & Software Engineer',

  /** Title template for sub-pages (%s is replaced by the page title) */
  titleTemplate: '%s | Ronit Jadhav',

  /** Meta description */
  description:
    "Based in Germany, I'm a Geospatial Developer and Software Engineer specializing in maps, data visualization, and web technologies. Expert in ArcGIS, QGIS, OpenLayers, Python, and JavaScript.",

  /** SEO keywords */
  keywords: [
    'Geospatial Developer',
    'Software Engineer',
    'Germany',
    'ArcGIS',
    'QGIS',
    'OpenLayers',
    'Leaflet',
    'Python',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'PostGIS',
    'GIS',
    'Web Development',
    'Data Visualization',
    'Maps',
    'Cartography',
    'Remote Sensing',
  ],

  /** Open Graph image URL (absolute URL) */
  ogImage: `${siteUrls.baseUrl}/ronit.png`,

  /** Site name for Open Graph */
  siteName: 'Ronit Jadhav Portfolio',

  /** Google Verification code (optional — leave empty to omit the meta tag) */
  googleVerification: '',
};

// ---------------------
// Footer
// ---------------------

export const footerConfig = {
  /** Left-side copyright text — {year} will be replaced at runtime */
  copyrightText: '{name} | Built with ❤ & ☕',

  /** Right-side tech badge text */
  techBadge: '</> with Next.js + Tailwind',
};
