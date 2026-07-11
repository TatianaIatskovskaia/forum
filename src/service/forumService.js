import * as postRepository from '../repository/postRepository.js';

export const addPost = async (author, data) => {
    const tags = [...new Set(data.tags)];
    return await postRepository.createPost({author, ...data, tags});
};

export const findPostById = async id => await postRepository.findPostById(id);

export const addLike = async id => await postRepository.addLike(id);

export const findPostByAuthor = async author => await postRepository.findPostByAuthor(author);

export const addComment = async (id, commenter, message) => {
    const comment = {
        user: commenter,
        message: message
    };
    return await postRepository.addComment(id, comment);
};

export const deletePost =  async id => await postRepository.deletePostById(id);

export const findPostsByTags = async (tagsString) => {
    const tags = tagsString.split(',').map(tag => tag.trim());
    return await postRepository.findPostsByTags(tags);
};

export const findPostsByPeriod = async (dateFrom, dateTo) => await postRepository.findPostsByPeriod(dateFrom, dateTo);

export const updatePost = async (id, data) => await postRepository.updatePost(id, data);