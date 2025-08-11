import { NextFunction, Request, Response } from "express";

import * as BlogService from "@blog/services/blog.service";
import { Messages, PAGE, PAGE_SIZE } from "@assets/constants";
import { sendResponse } from "@utils/index";

export const createBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const blog = await BlogService.createBlog(req.body);

    sendResponse(
      res,
      200,
      Messages.STATUS.SUCCESS,
      Messages.CREATED.BLOG,
      blog
    );
  } catch (error) {
    console.log("create errorr", error);
    next(error);
  }
};

export const getAllBlogs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || PAGE;
    const pageSize = parseInt(req.query.limit as string) || PAGE_SIZE;

    const blogs = await BlogService.findAllBlogs(page, pageSize);

    sendResponse(
      res,
      200,
      Messages.STATUS.SUCCESS,
      Messages.FETCHED_ALL.BLOGS,
      blogs.data,
      blogs.pagination
    );
  } catch (error) {
    console.log("blogs error", error);
    next(error);
  }
};

export const searchBlogs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // const query = req.query.q as string;
    const { q, filter, sort } = req.query;
    const parsedFilter = filter ? JSON.parse(filter as string) : {};
    const parsedSort = sort ? JSON.parse(sort as string) : {};

    const options = { filter: parsedFilter, sort: parsedSort };

    const blogs = await BlogService.searchBlogs({
      query: q as string,
      options,
    });
    sendResponse(
      res,
      200,
      Messages.STATUS.SUCCESS,
      "blog query fetched",
      blogs
    );
  } catch (error) {
    next(error);
  }
};

export const getBlogById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string;

    const blog = await BlogService.findBlogById(id);

    sendResponse(
      res,
      200,
      Messages.STATUS.SUCCESS,
      Messages.FETCHED.BLOG,
      blog
    );
  } catch (error) {
    console.log("blog error", error);
    next(error);
  }
};

export const updateBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string;
    const blog = await BlogService.updateBlogById(id, req.body);

    sendResponse(
      res,
      200,
      Messages.STATUS.SUCCESS,
      Messages.UPDATED.BLOG,
      blog
    );
  } catch (error) {
    console.log("update errorr", error);
    next(error);
  }
};

export const deleteBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string;
    const blog = await BlogService.deleteBlogById(id);

    sendResponse(
      res,
      200,
      Messages.STATUS.SUCCESS,
      Messages.DELETED.BLOG,
      blog
    );
  } catch (error) {
    console.log("delete errorr", error);
    next(error);
  }
};
