import * as postRepository from '../repository/postRepository.js';

export const addPost = async (author, data) => {
    const tags = [...new Set(data.tags)];
    return await postRepository.createPost({author, ...data, tags});
};

export const findPostById = async id => await postRepository.findPostById(id);

export const addLike = async (id) => {
    // TODO
};

export const findPostByAuthor = async (author) => {
    // TODO
};

export const addComment = async (id, commenter, message) => {
    // TODO
};

export const deletePost =  async id => await postRepository.deletePostById(id);

export const findPostsByTags = async (tagsString) => {
    // TODO
};

export const findPostByPeriod = async (startDate, endDate) => {
    // TODO
};

export const updatePost = async (id, data) => {
    // TODO
}