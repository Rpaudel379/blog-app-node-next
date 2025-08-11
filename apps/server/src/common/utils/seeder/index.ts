import mongoose, { ClientSession } from "mongoose";
import { config } from "dotenv";
import { faker } from "@faker-js/faker";
import {
  categories,
  codeSnippets,
  headings,
  paragraphs,
  tags,
  todoList,
} from "./data";
import Blog from "../../../modules/blog/models/Blog";
import Category from "../../../modules/blog/models/Category";
import Tag from "../../../modules/blog/models/Tag";
import ImageMetadata from "../../../modules/common/image/image.model";

// dotenv config
config();

type JSONContent = {
  type?: string;
  attrs?: Record<string, any>;
  content?: JSONContent[];
  marks?: {
    type: string;
    attrs?: Record<string, any>;
    [key: string]: any;
  }[];
  text?: string;
  [key: string]: any;
};

const generateRandomContent = (): string => {
  const paragraphCount = 2 + Math.floor(Math.random() * 3);

  const content: JSONContent = {
    type: "doc",
    content: [],
  };

  // add heading
  const heading: JSONContent = {
    type: "heading",
    attrs: { level: 1 },
    content: [
      {
        type: "text",
        marks: [{ type: "bold" }],
        text: headings[Math.floor(Math.random() * headings.length)],
      },
    ],
  };

  // Add paragraphs
  for (let i = 0; i < paragraphCount; i++) {
    const paragraph: JSONContent = {
      type: "paragraph",
      content: [
        {
          type: "text",
          text: paragraphs[Math.floor(Math.random() * paragraphs.length)],
        },
      ],
    };
    content.content?.push(paragraph);
  }

  // add image
  if (Math.random() > 0.7) {
    const image: JSONContent = {
      type: "image",
      attrs: {
        src: faker.image.urlPicsumPhotos(),
        alt: null,
        title: headings[Math.floor(Math.random() * headings.length)],
        width: 416.4,
        height: 278.129,
      },
    };
    content.content?.push(image);
  }

  // Add code block
  if (Math.random() > 0.5) {
    const codeSnippet =
      codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    const codeBlock: JSONContent = {
      type: "codeBlock",
      attrs: {
        language: codeSnippet?.language,
      },
      content: [
        {
          type: "text",
          text: codeSnippet?.code,
        },
      ],
    };
    content.content?.push(codeBlock);
  }

  // Add bullet list
  if (Math.random() > 0.6) {
    const bulletList: JSONContent = {
      type: "bulletList",
      content: Array.from(
        { length: faker.number.int({ min: 2, max: 5 }) },
        () => ({
          type: "listItem",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: todoList[Math.floor(Math.random() * todoList.length)],
                },
              ],
            },
          ],
        })
      ),
    };
    content.content?.push(bulletList);
  }

  // Add another heading and paragraph
  if (Math.random() > 0.5) {
    const subHeading: JSONContent = {
      type: "heading",
      attrs: { level: faker.number.int({ min: 1, max: 3 }) },
      content: [
        {
          type: "text",
          marks: [{ type: "bold" }],
          text: headings[Math.floor(Math.random() * headings.length)],
        },
      ],
    };
    content.content?.push(subHeading);

    const concludingParagraph: JSONContent = {
      type: "paragraph",
      content: [
        {
          type: "text",
          content: [
            {
              type: "text",
              text: paragraphs[Math.floor(Math.random() * paragraphs.length)],
            },
          ],
        },
      ],
    };

    content.content?.push(concludingParagraph);
  }
  return JSON.stringify(content);
};

const seedCategories = async () => {
  console.log("Seeding categories...");
  const bulkCategories = [...categories].map((category) => ({
    name: category,
    createdAt: new Date(), // Manually adding timestamps
    updatedAt: new Date(),
  }));
  const categoryObjects = await mongoose.connection.db
    ?.collection("categories")
    .insertMany(bulkCategories);

  return Object.values(categoryObjects?.insertedIds!).map((id) =>
    id.toString()
  );
};

const seedTags = async () => {
  console.log("Seeding tags...");
  const bulkTags = [...tags].map((tag) => ({
    name: tag,
    createdAt: new Date(), // Manually adding timestamps
    updatedAt: new Date(),
  }));
  const tagObjects = await mongoose.connection.db
    ?.collection("tags")
    .insertMany(bulkTags);
  return Object.values(tagObjects?.insertedIds!).map((id) => id.toString());
};

const seedImageMetadata = async () => {
  console.log("Seeding images metadata...");
  // for now just return images saved in database
  return await mongoose.connection.db
    ?.collection("imagemetadatas")
    .find({})
    .toArray();
};

export const seedDatabase = async (blogCount: number = 10) => {
  let session: ClientSession;
  // connect to mongodb, if not already connected
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.DB_URI ?? "");
  }
  session = await mongoose.startSession();
  session.startTransaction();
  try {
    await mongoose.connection.db?.collection("blogs").deleteMany({});
    await mongoose.connection.db?.collection("categories").deleteMany({});
    await mongoose.connection.db?.collection("tags").deleteMany({});
    return;
    const categories = await seedCategories();
    const tags = await seedTags();
    const imageMetadatas = await seedImageMetadata();

    console.log(categories);
    console.log(tags);
    console.log(imageMetadatas);
    console.log("database seeded");

    await session.commitTransaction();
    return {
      categories: categories.length,
      tags: tags.length,
      // images: imageMetadatas.length,
      // blogs: blogCount,
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error seeding database:", error);
    throw error;
  } finally {
    session.endSession();
  }
};

if (require.main === module) {
  seedDatabase()
    .then((result) => {
      console.log("Seeding complete:", result);
      mongoose.disconnect();
    })
    .catch((error) => {
      console.error("Seeding failed:", error);
      mongoose.disconnect();
      process.exit();
    });
}
