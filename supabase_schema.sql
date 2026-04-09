-- Supabase Schema for OSIF Barcelona

-- Extension for UUID (usually enabled by default in Supabase)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE orchestra_info (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    description_es TEXT,
    description_en TEXT,
    description_fr TEXT,
    description_ca TEXT,
    hero_image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE musicians (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    instrument_es TEXT NOT NULL,
    instrument_en TEXT,
    instrument_fr TEXT,
    instrument_ca TEXT,
    bio_es TEXT,
    bio_en TEXT,
    bio_fr TEXT,
    bio_ca TEXT,
    photo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_es TEXT NOT NULL,
    title_en TEXT,
    title_fr TEXT,
    title_ca TEXT,
    description_es TEXT,
    description_en TEXT,
    description_fr TEXT,
    description_ca TEXT,
    date TIMESTAMP WITH TIME ZONE NOT NULL,
    image_url TEXT,
    is_past BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE recruitment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    instrument_es TEXT NOT NULL,
    instrument_en TEXT,
    instrument_fr TEXT,
    instrument_ca TEXT,
    description_es TEXT,
    description_en TEXT,
    description_fr TEXT,
    description_ca TEXT,
    count INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE sponsors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description_es TEXT,
    description_en TEXT,
    description_fr TEXT,
    description_ca TEXT,
    logo_url TEXT,
    website_url TEXT,
    display_order INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE banners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_es TEXT NOT NULL,
    title_en TEXT,
    title_fr TEXT,
    title_ca TEXT,
    message_es TEXT NOT NULL,
    message_en TEXT,
    message_fr TEXT,
    message_ca TEXT,
    button_label_es TEXT,
    button_label_en TEXT,
    button_label_fr TEXT,
    button_label_ca TEXT,
    button_url TEXT,
    is_active BOOLEAN DEFAULT false,
    priority INTEGER DEFAULT 1,
    background_style TEXT DEFAULT 'primary',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

INSERT INTO admin_users (name, email, password_hash) 
VALUES ('Isabelle Claret', 'isabelle.naveclaret@gmail.com', '$2b$10$5NEqUe6VOtPIgwqEwZNmPetU5tP/0Ppy8hHhtQ8GvCRr1QDyhKoL.');
