
// data.js - 你的个人数据配置文件

const myData = {
    // === 个人简介 (About Me) ===
    // 按段落分开，每一项代表一段
    about: [
        "I am a second-year Master's student majoring in Surveying and Mapping Science and Technology at the Innovation Academy for Precision Measurement Science and Technology, Chinese Academy of Sciences (CAS), Wuhan, China. My research primarily focuses on cryosphere remote sensing, particularly the automated detection, tracking, and evolution analysis of Antarctic ice shelf rifts using deep learning and multi-source satellite observations.",
        "I am currently preparing to apply for an Ph.D. program (CSC or full scholarship) to further my research. Please feel free to reach out if you have any advice or would like to discuss potential research collaborations."
    ],

    // === 技能详细描述 (Skills Details) ===
    skillsText: {
        programming: [
            "I have a strong interest in programming and its applications in cryosphere remote sensing. I applied programming to practical problems involving GNSS data processing, point cloud processing, and remote sensing imagery analysis. I have experience with Python, MATLAB, and JavaScript, which I regard as essential tools for solving complex geospatial and scientific problems.",
            "Python is my primary programming language, which I extensively use for deep learning and remote sensing research. My main focus is on semantic segmentation and vision foundation models, particularly the Segment Anything Model (SAM). I have developed few-shot SAM-based frameworks for automatically extracting and tracking cryospheric features, including ice shelf rifts. I am also interested in exploring advanced deep learning architectures and their applications in large-scale geospatial analysis."
        ],

        spatial: [
            "I have experience in multi-source remote sensing data processing and spatial analysis. I am familiar with Geographic Information System (GIS) and remote sensing software, including ArcGIS Pro, QGIS, ENVI, and SNAP. My research involves processing and analyzing various satellite datasets, including Sentinel and Landsat imagery, ICESat-2 data, and other derived remote sensing products. I am particularly interested in leveraging Google Earth Engine (GEE) for large-scale geospatial data processing and analysis, with a specific emphasis on cryosphere remote sensing."],
    },

    // === 研究项目 (Research Projects) ===
    projects: [
        {
            title: "Automated Tracking, Dataset Construction, and Environmental Driver Analysis of Antarctic Ice Shelf Rifts",
            date: "Jun. 2025 – Present",
            role: "Master's Thesis Research",
            desc: "Developed a few-shot Segment Anything Model (SAM)-based framework with spatiotemporal correction for automated rift tracking across 768 optical satellite images (2015–2025), without manual cloud screening, identifying recent changes in the Amery Ice Shelf rift system. Currently developing a multi-source remote sensing framework for automated Antarctic ice shelf rift detection and tracking, while constructing a 2016–2026 decadal dataset containing vectorized rift boundaries, temporal variations in rift length and width, rift classifications, and anomalous propagation events. Integrating ice velocity, atmospheric, and oceanic variables to investigate the environmental drivers of anomalous rift propagation."
        },
        {
            title: "Spatiotemporal Analysis of Anthropogenic CO₂ Emissions in China Using Multi-Source Remote Sensing Data",
            date: "Feb. 2024 – Aug. 2025",
            role: "Key Contributor",
            desc: "Analyzed the spatiotemporal distribution and clustering patterns of anthropogenic CO₂ emissions across China from 2005 to 2020. Evaluated the EDGAR and ODIAC emission inventories through correlation analysis and integrated multi-source remote sensing data using Random Forest modeling and spatial autocorrelation analysis. Contributed to the development of a high-resolution anthropogenic CO₂ emission inventory, including data processing, manuscript drafting, and revisions."
        },
        {
            title: "Coupling Coordination Analysis of Land Use and Urbanization in the Changsha–Zhuzhou–Xiangtan Urban Agglomeration",
            date: "Aug. 2023 – Jun. 2025",
            role: "Key Contributor",
            desc: "Investigated the spatial relationship between land-use efficiency and urbanization in the Changsha–Zhuzhou–Xiangtan Urban Agglomeration. Integrated multi-source remote sensing data to evaluate their coupling coordination degree, identify spatial coupling patterns, and analyze regional differences. Contributed to methodology selection, data processing, manuscript drafting, and revisions."
        },
        {
            title: "Traffic Accident Data Acquisition and Spatiotemporal Impact Analysis Based on Ubiquitous Surveying and Mapping",
            date: "Jun. 2023 – May 2024",
            role: "Project Leader",
            desc: "Led a provincial undergraduate innovation project aimed at improving the completeness, timeliness, and accuracy of traffic accident data collection. Developed the \"Zhunxing\" mobile application using HTML, CSS, and JavaScript, establishing a mobile-based system for traffic accident data collection and management. Obtained software copyright registration as the first author."
        }
    ],

    // === 教育经历 (Education) ===
    education: [
        {
            degree: "M.Eng. in Surveying and Mapping Science and Technology",
            gpa: "",
            time: "Sep. 2025 - Present",
            school: "Innovation Academy for Precision Measurement Science and Technology, Chinese Academy of Sciences (CAS)"
        },
        {
            degree: "B.Eng. in Surveying and Mapping Engineering",
            gpa: "3.86 / 4.00",
            time: "Sep. 2021 - Jun. 2025",
            school: "Changsha University of Science and Technology"
        }
    ],

    // === 荣誉与奖励 (Honors & Awards) ===
    awards: [
        {
            name: "National Scholarship for Undergraduate Students",
            org: "Ministry of Education",
            year: "2025"
        },
        {
            name: "Outstanding Graduate of Hunan Province",
            org: "Department of Education of Hunan Province",
            year: "2025"
        },
        {
            name: "Top Ten Student of the 20th Selection",
            org: "Changsha University of Science and Technology",
            year: "2025"
        }
    ],

    // === 发表论文 (Publications) ===
    publications: [
        {
            id: 1,
            title: "Fusing a foundation model with spatiotemporal correction for automated long-term tracking of rift propagation from satellite imagery: A case study of the Amery Ice Shelf.",
            authors: "<strong>Guo, Z.</strong>, Huang, R., Zhang, Y., Zhu, Y., et al. (2026)",
            journal: "GIScience & Remote Sensing, 63, 2754655.",
            doi: "https://doi.org/10.1080/15481603.2026.2754655",
            desc: "This study proposes a foundation model-based framework integrated with spatiotemporal correction for automated long-term tracking of Antarctic ice shelf rift propagation. By combining few-shot fine-tuning of SAM with temporal information, the framework enables automated rift extraction and tracking from multi-temporal satellite imagery, providing new insights into the evolution of ice shelf rift systems."
        },
        {
            id: 2,
            title: "Spatial coupling coordination evaluation between land use efficiency and urbanization in the Chang-Zhu-Tan urban agglomeration, China.",
            authors: "Zheng, Q., Zhu, H., Xia, Q., <strong>Guo, Z.</strong>, et al. (2025)",
            journal: "Advances in Space Research, 75, 8642-8656.",
            doi: "https://doi.org/10.1016/j.asr.2025.04.023",
            desc: "This study investigates the coupling coordination relationship between land use efficiency and urbanization in the Changsha-Zhuzhou-Xiangtan Urban Agglomeration. By integrating multi-source remote sensing data with socioeconomic statistics, an evaluation index system was established to analyze regional coupling coordination patterns. My contributions included data processing, methodology implementation, results analysis, and manuscript drafting and revision."
        },
        {
            id: 3,
            title: "Spatial and temporal characterization of anthropogenic CO2 emissions in China by integrating multi-source remote sensing data.",
            authors: "Xu, S., Zhou, X., <strong>Guo, Z.</strong> (2025)",
            journal: "Remote Sensing Technology and Application, 40(4), 1036-1051.",
            doi: "http://www.rsta.ac.cn/EN/10.11873/j.issn.1004-0323.2025.4.1036",
            desc: "This study investigates the spatiotemporal characteristics of anthropogenic CO2 emissions in China by integrating multi-source remote sensing data. A high-resolution estimation framework was developed using the Random Forest algorithm, combining global emission inventories such as EDGAR and ODIAC with auxiliary remote sensing information, including nighttime lights and OMI-NO2 concentrations. My contributions included multi-source data acquisition and processing, results analysis, and initial manuscript drafting."
        }
    ]
};
