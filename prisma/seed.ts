import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { BLOG_POSTS } from "../src/data/blogs";
import { GALLERY_IMAGES, SERVICES } from "../src/lib/constants";
import { TESTIMONIALS } from "../src/data/content";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  await prisma.user.upsert({
    where: { email: "admin@eliteautocare.co.in" },
    update: { name: "Nihar Patel", role: "admin" },
    create: {
      email: "admin@eliteautocare.co.in",
      name: "Nihar Patel",
      role: "admin",
    },
  });

  for (const service of SERVICES) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        title: service.title,
        description: service.description,
        icon: service.icon,
      },
      create: {
        slug: service.slug,
        title: service.title,
        description: service.description,
        icon: service.icon,
        sortOrder: SERVICES.indexOf(service),
      },
    });
  }

  for (const [index, testimonial] of TESTIMONIALS.entries()) {
    const existing = await prisma.testimonial.findFirst({
      where: { name: testimonial.name },
    });

    if (existing) {
      await prisma.testimonial.update({
        where: { id: existing.id },
        data: {
          review: testimonial.review,
          rating: testimonial.rating,
          vehicle: testimonial.vehicle,
          sortOrder: index,
        },
      });
    } else {
      await prisma.testimonial.create({
        data: {
          name: testimonial.name,
          review: testimonial.review,
          rating: testimonial.rating,
          vehicle: testimonial.vehicle,
          sortOrder: index,
        },
      });
    }
  }

  for (const post of BLOG_POSTS) {
    await prisma.blog.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        metaTitle: post.metaTitle,
        metaDesc: post.metaDesc,
        publishedAt: new Date(post.publishedAt),
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        metaTitle: post.metaTitle,
        metaDesc: post.metaDesc,
        publishedAt: new Date(post.publishedAt),
      },
    });
  }

  for (const [index, image] of GALLERY_IMAGES.entries()) {
    const existing = await prisma.gallery.findFirst({
      where: { alt: image.alt },
    });

    if (existing) {
      await prisma.gallery.update({
        where: { id: existing.id },
        data: { src: image.src, category: image.category, sortOrder: index },
      });
    } else {
      await prisma.gallery.create({
        data: {
          src: image.src,
          alt: image.alt,
          category: image.category,
          sortOrder: index,
        },
      });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
