const service = require('../services/approvisionnementService');

const list = async (req, res) => {
  try {
    const items = await service.getAll();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

const create = async (req, res) => {
  try {
    const { reference, date, fournisseur, montantTotal, statut, articles } = req.body;
    if (!reference || !date || !fournisseur) {
      return res.status(400).json({ error: 'Champs manquants' });
    }
    const data = {
      reference,
      date: new Date(date),
      fournisseur,
      montantTotal: Number(montantTotal) || 0,
      statut: statut || 'En attente',
      articles: JSON.stringify(articles || [])
    };
    const created = await service.create(data);
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Impossible de créer' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await service.remove(id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Impossible de supprimer' });
  }
};

module.exports = { list, create, remove };
