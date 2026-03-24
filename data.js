// data.js - 你的个人数据配置文件

const myData = {
    // === 个人简介 (About Me) ===
    // 按段落分开，每一项代表一段
    about: [
        "I am a first-year Master's student majoring in Surveying and Mapping Science and Technology at the Innovation Academy for Precision Measurement Science and Technology, Chinese Academy of Sciences (CAS). My research primarily focuses on cryosphere remote sensing, specifically exploring how advanced AI models can be integrated to solve complex geographical problems.",
        // 如果想把这句加回来，只要取消注释即可
        // "I am highly motivated and currently preparing to apply for an overseas Ph.D. program (CSC or full scholarship) to further my research in ice dynamics and automated remote sensing interpretation."
    ],

    // === 技能详细描述 (Skills Details) ===
    skillsText: {
        programming: [
            "I am interested in programming. During my undergraduate studies, I actively applied programming to solve practical course problems, including GNSS data processing, point cloud data processing, and image processing. Having worked with languages such as Python, C, C#, and JavaScript, I consider these programming languages to be powerful and essential tools for tackling complex challenges.",
            "Currently, my primary programming language is Python, which I extensively use for image processing and deep learning. My focus is particularly on semantic segmentation—utilizing architectures like U-Net and DeepLab—as well as vision foundation models such as the Segment Anything Model (SAM). In fact, my research heavily relies on applying SAM to extract specific features in Amery Ice Shelf and Petermann Glacier. Additionally, I maintain a strong interest in MATLAB, especially regarding its application in the numerical simulation of glaciers."
        ],
        spatial: [
            "I am proficient in various Geographic Information System (GIS) software, such as ArcGIS Pro and QGIS, and possess a solid understanding of the fundamental principles of spatial data processing, particularly in handling multi-source remote sensing data. During my undergraduate studies, I engaged extensively in processing diverse satellite datasets, including the Sentinel and Landsat series, ICESat-2, and various derivative products.",
            "Currently, my primary focus is on exploring how to better leverage the Google Earth Engine (GEE) platform to process these massive datasets, with a specific emphasis on its applications in cryosphere remote sensing."
        ]
    },

    // === 研究项目 (Research Projects) ===
    projects: [
        {
            title: "Cryosphere Feature Segmentation via SAM",
            desc: "Fine-tuned the Segment Anything Model (SAM) using parameter-efficient methods like LoRA to automatically and precisely segment supraglacial lakes and ice crevasses from remote sensing imagery."
        },
        {
            title: "Amery Ice Shelf Dynamics Analysis",
            desc: "Processed multi-source remote sensing data to analyze the ice flow velocity and evaluate the rift propagation patterns on the Amery Ice Shelf."
        }
    ],

    // === 教育经历 (Education) ===
    education: [
        {
            degree: "M.E. in Surveying and Mapping Science and Technology",
            gpa: "",
            time: "Sep. 2025 - Present",
            school: "Innovation Academy for Precision Measurement Science and Technology, Chinese Academy of Sciences (CAS)"
        },
        {
            degree: "B.E. in Surveying and Mapping Engineering",
            gpa: "3.84 / 4.00",
            time: "Sep. 2021 - Jun. 2025",
            school: "Changsha University of Science and Technology"
        }
    ],


    // === 荣誉与奖励 (Honors & Awards) ===
    awards: [
        { name: "National Scholarship", org: "Ministry of Education", year: "2025" },
        { name: "Outstanding Graduate of Hunan Province", org: "Department of Education of Hunan Province", year: "2025" },
        { name: "Top Ten Outstanding College Students of Changsha University of Science and Technology in the 20th Session", org: "Changsha University of Science and Technology", year: "2025" }
    ],

    // === 发表论文 (Publications) ===
    publications: [
        {
            id: 1,
            title: "Automated Tracking of Ice Shelf Rift Propagation Using the Segment Anything Model",
            authors: "<strong>Guo, Z.</strong>, et al.",
            journal: "<em>(In preparation)</em>",
            doi: "",
            desc: "This paper introduces a novel approach using a fine-tuned SAM to automatically extract and track the propagation of rifts."
        },
        {
            id: 2,
            title: "Spatial coupling coordination evaluation between land use efficiency and urbanization in the chang-zhu-tan urban agglomeration, china.",
            authors: "Zheng, Q., Zhu, H., Xia, Q., <strong>Guo, Z.</strong>, & Zhu, L. (2025)",
            journal: "Advances in Space Research, 75(12), 8642–8656.",
            doi: "https://doi.org/10.1016/j.asr.2025.04.023",
            desc: "This paper focuses on the Chang-Zhu-Tan Urban Agglomeration (in Hunan Province) as the research area. By utilizing multi-source remote sensing data combined with ground statistical data, we constructed an evaluation index system for land use efficiency and urbanization level. We employed the Entropy Weight Method and the Coupling Coordination Degree Model to analyze the coupling coordination degree. I completed this work during my undergraduate years (2023.08 - 2024.09). I completed the majority of the work in this paper, including downloading and analyzing experimental data, presenting and discussing the results, and drafting and revising the manuscript.",
        },
        {
            id: 3,
            title: "Spatial and temporal characterization of anthropogenic CO2 emissions in China by integrating multi-source remote sensing data.",
            authors: "Xu S., Zhou X., <strong>Guo, Z.</strong> (2025)",
            journal: "Remote Sensing Technology and Application, 40(4), 1036-1051. [融合多源遥感数据的中国人为CO2排放时空特征分析. 遥感技术与应用, 2025, 40(4):1036-1051.]",
            doi: "http://www.rsta.ac.cn/EN/10.11873/j.issn.1004-0323.2025.4.1036",
            desc: "This paper focuses on the spatiotemporal characteristics of anthropogenic CO2 emissions in China by integrating multi-source remote sensing data. To address the limitations in spatial resolution and local accuracy of existing global datasets like EDGAR and ODIAC, we built a high-resolution estimation model using the Random Forest algorithm. We fused these global inventories with auxiliary remote sensing data, specifically nighttime lights and OMI-NO2 concentrations. I was involved in this work during 2024.02 - 2024.06). My main contributions included downloading and analyzing the multi-source remote sensing data, presenting and discussing the results, and writing the initial manuscript. This work was ultimately published in a Chinese core journal."
        }
    ]
};