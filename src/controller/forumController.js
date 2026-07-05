import * as service from '../service/forumService.js'

export const addPost = async (req, res) => {
    const success = await service.addPost(req.body, req.params.author);
    if (success) return res.status(201).send('Created');
}

export const findPostById = async (req, res) => {
    const post = await service.findPostById(req.params.id);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).send('Not Found');
    }
};

export const addLike = async (req, res) => {
    const success = await service.addLike(req.params.id);
    if (success) {
        return res.status(200).send('No Content');
    } else {
        return res.status(404).send('Not Found');
    }
};

export const findPostByAuthor = async (req, res) => {
    const posts = await service.findPostByAuthor(req.params.author);
    if (posts) {
        return res.status(200).json(posts);
    }
};

export const addComment = async (req, res) => {
    const post = await service.addComment(req.params.id, req.params.author, req.body.message);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).send('Not Found');
    }
};

export const deletePost = async (req, res) => {
    const post = await service.deletePost(req.params.id);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).json({
            "timestamp": new Date().toISOString(),
            "status": 404,
            "error": "Not Found",
            "message": `Post with id = ${req.params.id} not found`,
            "path": req.path
        });
    }
};

export const findPostsByTags = async (req, res) => {
    const posts = await service.findPostsByTags(req.query.values);
    if (posts) {
        return res.status(200).json(posts);
    }
};

export const findPostByPeriod = async (req, res) => {
    const {startDate, endDate} = req.query;
    const posts = await service.findPostByPeriod(startDate, endDate);
    if (posts) {
        return res.status(200).json(posts);
    }
};

export const updatePost = async (req, res) => {
    const post = await service.updatePost(req.params.id, req.body);
    if (post) {
        return res.status(200).json(post);
    } else {
        return res.status(404).send('Not Found');
    }
};