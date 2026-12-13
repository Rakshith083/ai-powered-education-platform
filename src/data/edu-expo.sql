CREATE DATABASE edu_expo;

CREATE SCHEMA public;

CREATE TABLE public.colleges (
    id integer NOT NULL,
    name character varying NOT NULL,
    city character varying NOT NULL,
    state character varying NOT NULL,
    website character varying,
    "createdAt" timestamp without time zone DEFAULT now () NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now () NOT NULL,
    "deleteDate" timestamp without time zone
);

CREATE TABLE public.course_tags (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text,
    "createdAt" timestamp without time zone DEFAULT now () NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now () NOT NULL,
    "deleteDate" timestamp without time zone
);

CREATE TABLE public.courses (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text,
    duration character varying,
    level character varying,
    "createdAt" timestamp without time zone DEFAULT now () NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now () NOT NULL,
    "deleteDate" timestamp without time zone
);

CREATE TABLE public.college_course_map (
    id uuid DEFAULT public.uuid_generate_v4 () NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now () NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now () NOT NULL,
    "deletedAt" timestamp without time zone,
    "collegeId" integer NOT NULL,
    "courseId" integer NOT NULL
);

CREATE TABLE public.course_tag_map (
    id integer NOT NULL,
    "courseId" integer NOT NULL,
    "tagId" integer NOT NULL,
    "deleteDate" timestamp without time zone
);

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        1,
        'Green Valley College',
        'Bangalore',
        'Karnataka',
        'https://greenvalley.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        2,
        'Sunrise Institute of Technology',
        'Mysore',
        'Karnataka',
        'https://sunrise.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        3,
        'Pioneer Academy',
        'Hubli',
        'Karnataka',
        'https://pioneer.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        4,
        'Everest College',
        'Mumbai',
        'Maharashtra',
        'https://everest.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        5,
        'Global Knowledge Institute',
        'Pune',
        'Maharashtra',
        'https://gki.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        6,
        'Riverdale College',
        'Chennai',
        'Tamil Nadu',
        'https://riverdale.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        7,
        'Silver Oak University',
        'Hyderabad',
        'Telangana',
        'https://silveroak.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        8,
        'Skyline Institute',
        'Delhi',
        'Delhi',
        'https://skyline.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        9,
        'Future Minds College',
        'Bangalore',
        'Karnataka',
        'https://futureminds.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        10,
        'National Arts College',
        'Mangalore',
        'Karnataka',
        'https://nationalarts.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        11,
        'Oxford Park College',
        'Pune',
        'Maharashtra',
        'https://oxfordpark.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        12,
        'Bright Horizon Institute',
        'Hyderabad',
        'Telangana',
        'https://brighthorizon.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        13,
        'Golden Gate College',
        'Chennai',
        'Tamil Nadu',
        'https://goldengate.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        14,
        'Crescent Academy',
        'Mumbai',
        'Maharashtra',
        'https://crescent.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        15,
        'Royal Heights College',
        'Mysore',
        'Karnataka',
        'https://royalheights.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        16,
        'Blue Ridge Institute',
        'Delhi',
        'Delhi',
        'https://blueridge.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        17,
        'Unity College',
        'Bangalore',
        'Karnataka',
        'https://unity.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        18,
        'Mountain View University',
        'Pune',
        'Maharashtra',
        'https://mountainview.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        19,
        'Western Valley College',
        'Hyderabad',
        'Telangana',
        'https://westernvalley.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        20,
        'Prestige Institute',
        'Chennai',
        'Tamil Nadu',
        'https://prestige.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        21,
        'Emerald College',
        'Mumbai',
        'Maharashtra',
        'https://emerald.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        22,
        'Galaxy Institute of Science',
        'Hubli',
        'Karnataka',
        'https://galaxy.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        23,
        'Prime Academy',
        'Mangalore',
        'Karnataka',
        'https://primeacademy.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        24,
        'Northern Lights College',
        'Delhi',
        'Delhi',
        'https://northernlights.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        25,
        'Wisdom University',
        'Bangalore',
        'Karnataka',
        'https://wisdom.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        26,
        'Summit College',
        'Pune',
        'Maharashtra',
        'https://summit.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        27,
        'Urban Tech Institute',
        'Hyderabad',
        'Telangana',
        'https://urbantech.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        28,
        'Heritage College',
        'Chennai',
        'Tamil Nadu',
        'https://heritage.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        29,
        'Vision Academy',
        'Mumbai',
        'Maharashtra',
        'https://visionacademy.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        30,
        'Elite Institute',
        'Mysore',
        'Karnataka',
        'https://elite.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        31,
        'Vertex College',
        'Bangalore',
        'Karnataka',
        'https://vertex.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        32,
        'NextGen University',
        'Delhi',
        'Delhi',
        'https://nextgen.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        33,
        'Harmony College',
        'Pune',
        'Maharashtra',
        'https://harmony.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        34,
        'Knowledge Tree Institute',
        'Hyderabad',
        'Telangana',
        'https://knowledgetree.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        35,
        'Crystal College',
        'Chennai',
        'Tamil Nadu',
        'https://crystal.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        36,
        'Apex Academy',
        'Mumbai',
        'Maharashtra',
        'https://apex.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        37,
        'Eastwood College',
        'Bangalore',
        'Karnataka',
        'https://eastwood.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        38,
        'Dynamic Institute',
        'Mangalore',
        'Karnataka',
        'https://dynamic.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        39,
        'Oakridge College',
        'Hyderabad',
        'Telangana',
        'https://oakridge.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        40,
        'Cornerstone University',
        'Pune',
        'Maharashtra',
        'https://cornerstone.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        41,
        'Innovators Institute',
        'Delhi',
        'Delhi',
        'https://innovators.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        42,
        'Future Vision College',
        'Bangalore',
        'Karnataka',
        'https://futurevision.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        43,
        'Pinnacle Academy',
        'Mysore',
        'Karnataka',
        'https://pinnacle.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        44,
        'Zenith Institute',
        'Mumbai',
        'Maharashtra',
        'https://zenith.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        45,
        'Scholars College',
        'Chennai',
        'Tamil Nadu',
        'https://scholars.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        46,
        'Beacon University',
        'Hyderabad',
        'Telangana',
        'https://beacon.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        47,
        'Metro College',
        'Delhi',
        'Delhi',
        'https://metrocollege.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        48,
        'Infinity Institute',
        'Bangalore',
        'Karnataka',
        'https://infinity.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        49,
        'Elite Scholars Academy',
        'Pune',
        'Maharashtra',
        'https://elitescholars.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.colleges (
        id,
        name,
        city,
        state,
        website,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        50,
        'Aspire College',
        'Mumbai',
        'Maharashtra',
        'https://aspire.edu',
        '2026-12-12 17:37:38.425414',
        '2026-12-12 17:37:38.425414',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        1,
        'Programming',
        'Software development and coding',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        2,
        'Web Development',
        'Frontend and backend web technologies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        3,
        'Mobile Development',
        'Android and iOS application development',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        4,
        'Artificial Intelligence',
        'AI systems and applications',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        5,
        'Machine Learning',
        'Machine learning algorithms and models',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        6,
        'Deep Learning',
        'Neural networks and deep learning',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        7,
        'Data Science',
        'Data analysis and modeling',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        8,
        'Big Data',
        'Large scale data processing',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        9,
        'Cyber Security',
        'Information security and protection',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        10,
        'Cloud Computing',
        'Cloud platforms and services',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        11,
        'DevOps',
        'CI/CD and infrastructure automation',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        12,
        'Blockchain',
        'Distributed ledger technologies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        13,
        'IoT',
        'Internet of Things',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        14,
        'Networking',
        'Computer networking concepts',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        15,
        'Databases',
        'SQL and NoSQL databases',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        16,
        'Software Testing',
        'QA and testing methodologies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        17,
        'System Design',
        'Scalable system architecture',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        18,
        'Robotics',
        'Robotics and automation',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        19,
        'Game Development',
        'Video game design and development',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        20,
        'UI/UX Design',
        'User interface and experience design',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        21,
        'Business Analytics',
        'Business data analysis',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        22,
        'Project Management',
        'Project planning and execution',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        23,
        'Finance',
        'Financial management',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        24,
        'Accounting',
        'Accounting principles',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        25,
        'Marketing',
        'Digital and traditional marketing',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        26,
        'Human Resources',
        'Employee and organization management',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        27,
        'Entrepreneurship',
        'Startup and business creation',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        28,
        'E-Commerce',
        'Online business and commerce',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        29,
        'Digital Marketing',
        'Online marketing strategies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        30,
        'Operations Management',
        'Business operations and logistics',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        31,
        'Mathematics',
        'Applied and theoretical mathematics',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        32,
        'Statistics',
        'Statistical methods and analysis',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        33,
        'Physics',
        'Physical sciences',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        34,
        'Chemistry',
        'Chemical sciences',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        35,
        'Biology',
        'Life sciences',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        36,
        'Biotechnology',
        'Biotech and genetic technologies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        37,
        'Environmental Science',
        'Environmental studies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        38,
        'Healthcare',
        'Healthcare technologies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        39,
        'Nursing',
        'Patient care and nursing',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        40,
        'Pharmacy',
        'Pharmaceutical sciences',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        41,
        'Law',
        'Legal studies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        42,
        'Political Science',
        'Politics and governance',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        43,
        'Psychology',
        'Human behavior and cognition',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        44,
        'Economics',
        'Economic principles',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        45,
        'Commerce',
        'Business and commerce',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        46,
        'Education',
        'Teaching and learning',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        47,
        'Journalism',
        'Media and journalism',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        48,
        'Communication',
        'Communication studies',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        49,
        'Graphic Design',
        'Visual design and graphics',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tags (
        id,
        name,
        description,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        50,
        'Animation',
        'Animation and multimedia',
        '2026-12-12 17:49:01.997029',
        '2026-12-12 17:49:01.997029',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        1,
        'BCA',
        'Bachelor of Computer Applications',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        2,
        'BSc Computer Science',
        'Computer Science Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        3,
        'BSc Information Technology',
        'Information Technology Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        4,
        'BSc Data Science',
        'Data Science Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        5,
        'BSc Artificial Intelligence',
        'AI Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        6,
        'BSc Cyber Security',
        'Cyber Security Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        7,
        'BSc Cloud Computing',
        'Cloud Computing Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        8,
        'BSc Machine Learning',
        'Machine Learning Program',
        '3 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        9,
        'BTech Computer Science',
        'Computer Science Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        10,
        'BTech Information Technology',
        'IT Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        11,
        'BTech Artificial Intelligence',
        'AI Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        12,
        'BTech Data Science',
        'Data Science Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        13,
        'BTech Cyber Security',
        'Cyber Security Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        14,
        'BTech Cloud Computing',
        'Cloud Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        15,
        'BTech IoT',
        'Internet of Things',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        16,
        'BTech Robotics',
        'Robotics Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        17,
        'BTech Software Engineering',
        'Software Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        18,
        'BTech Blockchain Technology',
        'Blockchain Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        19,
        'BTech DevOps Engineering',
        'DevOps Engineering',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        20,
        'BTech Game Development',
        'Game Development',
        '4 Years',
        'UNDERGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        21,
        'MCA',
        'Master of Computer Applications',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        22,
        'MSc Computer Science',
        'Advanced Computer Science',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        23,
        'MSc Data Science',
        'Advanced Data Science',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        24,
        'MSc Artificial Intelligence',
        'Advanced AI',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        25,
        'MSc Cyber Security',
        'Advanced Security',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        26,
        'MSc Cloud Computing',
        'Advanced Cloud Computing',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        27,
        'MTech Computer Science',
        'Computer Science Engineering',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        28,
        'MTech Data Science',
        'Data Science Engineering',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        29,
        'MTech AI & ML',
        'Artificial Intelligence and Machine Learning',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.courses (
        id,
        name,
        description,
        duration,
        level,
        "createdAt",
        "updatedAt",
        "deleteDate"
    )
VALUES
    (
        30,
        'MBA Information Systems',
        'Business + Technology',
        '2 Years',
        'POSTGRADUATE',
        '2026-12-12 17:42:41.751747',
        '2026-12-12 17:42:41.751747',
        NULL
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (1, 1, 1, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (2, 1, 2, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (3, 1, 8, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (4, 2, 1, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (5, 2, 8, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (6, 2, 10, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (7, 3, 1, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (8, 3, 2, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (9, 3, 10, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (10, 4, 5, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (11, 4, 4, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (12, 4, 8, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (13, 5, 3, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (14, 5, 4, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (15, 5, 5, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (16, 6, 6, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (17, 6, 10, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (18, 6, 8, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (19, 7, 1, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (20, 7, 8, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (21, 7, 9, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (22, 8, 3, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (23, 8, 4, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (24, 8, 5, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (25, 9, 5, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (26, 9, 4, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (27, 9, 7, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (28, 10, 1, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (29, 10, 2, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.course_tag_map (id, "courseId", "tagId", "deleteDate")
VALUES
    (30, 10, 8, NULL) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '03bf1ea7-944a-4665-beba-d9bc94253cc6',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        1,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '66cb0c53-cc78-4934-aaa1-9a624a1f4a1d',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        1,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '03077304-10f4-4aec-b810-5d4706c4af39',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        1,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '40cdd022-5067-44c1-9c49-0c16d6d66fc1',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        1,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '63e74eeb-4a77-4d86-8bec-9e3f48f18362',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        1,
        6
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '4f9cdce4-1bae-42b9-8431-e36444e7ed37',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        1,
        7
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '6ea4d545-96f7-4cd6-b90e-e991672da2ea',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        2,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '74b988c0-e220-4d0c-9f1d-b777004dc9cf',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        2,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '2718998a-d5e2-4788-990b-a642b83f7c85',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        2,
        3
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'a6108ff2-29a8-4f77-9f0d-9b80015fd518',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        2,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '07265257-0e74-48b6-a50e-84f4c0f53c01',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        2,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '010d79ad-d7ea-4164-902d-5c32504d3eaf',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        3,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '2d0243ad-d8a3-4660-854e-c5859bd00105',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        3,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'cdc71d39-ef3c-4bce-84e3-080e8e5975e2',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        3,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'c28eea7b-cb98-4097-933f-48520729885c',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        3,
        6
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '30a11d90-01fd-479b-8294-74a5c73afb92',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        3,
        7
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '22cc3355-bc35-4289-805b-894feecedf06',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        4,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'f58e5547-f310-45de-ae37-0540683cc65d',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        4,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '198f7561-0e52-4f8b-84b2-f5b1a30388c6',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        4,
        3
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '961ce5fe-0c5f-47d9-a3e3-b3375e3fe9d3',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        4,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'ac5bc739-56ac-430a-ad36-a333c2f967dd',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        4,
        8
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '409f4b34-1481-407a-824b-8871609cbaba',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        5,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'd399ee26-ce7b-42ec-9dd2-5590b92103cf',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        5,
        3
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '4dedc8f5-60e2-498e-8029-38e7f388e022',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        5,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'f2d033e9-eedf-41df-876e-713350c6133c',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        5,
        6
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'aa94baa1-c230-4d46-af82-e2dd5c1de027',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        5,
        9
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'b2ae27d6-ca3b-4180-9d09-d1945b67f69f',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        6,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '5a0df5d3-3fc1-47d4-9de1-9330b3f1f203',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        6,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '4728188a-174e-4fa0-8cd9-281206c8b652',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        6,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'cdb316c6-b33a-4c1e-a922-f7c0df2d3ec3',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        6,
        7
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '025c78da-cf05-48b6-a5b1-6e7a7a2088e9',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        6,
        10
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '5cfeb9ed-32a3-473f-8c8c-0f9fd35d3ced',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        7,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '91f488f9-836f-4899-a93d-6a3f030430a1',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        7,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '4cfc1caf-d7d0-4959-adaa-2b009ecdbc3f',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        7,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '24677dbf-0a9f-46d6-b76d-9f3610063337',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        7,
        8
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'c18a6a01-f1c4-4136-b5a2-d25c3f5d0a65',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        7,
        10
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '7b38685f-8ff9-43d6-a4a4-eac408679967',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        8,
        3
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'b15d8886-a6b7-4302-a7d8-b11cdf45e321',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        8,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'd92dccfb-2403-472e-ba77-74d31b3817c4',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        8,
        6
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '2f8465e2-7ab6-4d69-b5dd-4c24837fc509',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        8,
        7
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'd1246140-92e0-4530-b5fc-0cb429c8a213',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        8,
        9
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '0614a6f9-58ff-42e3-9865-3d6f34b7f8b2',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        9,
        1
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '729f43ef-ad0b-4fb9-b673-73e97575e80c',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        9,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '0c464be2-f74e-4eb9-bb0c-babe91ace193',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        9,
        3
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '1c0a0b3d-5a8d-4736-8219-04c777edd027',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        9,
        4
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'd8c034a4-54a3-427b-8b28-2e29d96cdd5c',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        9,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'f35259ba-a6fe-4050-9abf-3b8a59f06681',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        10,
        2
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        'ddc77748-4116-48fa-9650-81e7b7e4243f',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        10,
        5
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '66d74a35-a4fa-4d3c-910d-82d7279d7b13',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        10,
        6
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '4e23641d-23e4-4741-8187-98d388176dcc',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        10,
        8
    ) ON CONFLICT DO NOTHING;

INSERT INTO
    public.college_course_map (
        id,
        "createdAt",
        "updatedAt",
        "deletedAt",
        "collegeId",
        "courseId"
    )
VALUES
    (
        '576e44b3-9cb9-441c-a60e-9c0e82fe53b9',
        '2026-12-12 18:37:35.500188',
        '2026-12-12 18:37:35.500188',
        NULL,
        10,
        10
    ) ON CONFLICT DO NOTHING;