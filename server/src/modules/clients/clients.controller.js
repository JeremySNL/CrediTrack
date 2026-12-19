import { validateClient, validateId } from "./clients.schema.js";
import * as clientsService from "./clients.service.js";

export const getClients = async (req, res) => {
  res.json(await clientsService.getClients(req.user));
};

export const getClient = async (req, res) => {
  const id = validateId(req.params.id);
  res.json(await clientsService.getClient(id, req.user));
};

export const createClient = async (req, res) => {
  validateClient(req.body);
  const client = await clientsService.createClient(req.body, req.user);
  res.status(201).json(client);
};

export const updateClient = async (req, res) => {
  const id = validateId(req.params.id);
  validateClient(req.body);
  res.json(await clientsService.updateClient(id, req.body, req.user));
};

export const deleteClient = async (req, res) => {
  const id = validateId(req.params.id);
  await clientsService.deleteClient(id, req.user);
  res.json({ message: "Client deleted" });
};
