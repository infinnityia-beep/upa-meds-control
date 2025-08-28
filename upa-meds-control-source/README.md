# UPA Meds Control - Sistema de Controle de Medicação

Sistema completo de controle de medicação para UPA (Unidade de Pronto Atendimento) com design futurista e integração com Supabase.

## 🎨 Características do Design

- **Fundo "Black Piano"** com mosaicos aleatórios e brilhos
- **Sidebar** com sombreados e tons de preto mais claros
- **Cards coloridos e animados** com cores vibrantes
- **Animações dinâmicas** de entrada e hover
- **Interface responsiva** para desktop e mobile

## 🏗️ Arquitetura

- **Frontend:** React + Vite + TailwindCSS
- **Backend:** Flask + Python
- **Banco de Dados:** Supabase (PostgreSQL)
- **Autenticação:** Supabase Auth

## 📋 Pré-requisitos

- Node.js 18+ e pnpm
- Python 3.11+
- Conta no Supabase

## 🚀 Instalação e Configuração

### 1. Frontend (React)

```bash
# Criar diretório do projeto
mkdir upa-meds-control-frontend
cd upa-meds-control-frontend

# Copiar arquivos do frontend
cp -r ../upa-meds-control-source/frontend-src ./src
cp -r ../upa-meds-control-source/frontend-public ./public
cp ../upa-meds-control-source/frontend-package.json ./package.json
cp ../upa-meds-control-source/frontend-vite.config.js ./vite.config.js
cp ../upa-meds-control-source/frontend-index.html ./index.html

# Instalar dependências
pnpm install

# Executar em desenvolvimento
pnpm run dev
```

### 2. Backend (Flask + Supabase)

```bash
# Criar diretório do projeto
mkdir upa-meds-control-backend
cd upa-meds-control-backend

# Copiar arquivos do backend
cp -r ../upa-meds-control-source/backend-src ./src
cp ../upa-meds-control-source/backend-requirements.txt ./requirements.txt

# Criar ambiente virtual
python3.11 -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows

# Instalar dependências
pip install -r requirements.txt
```

### 3. Configuração do Supabase

#### 3.1 Criar arquivo .env

```bash
# Criar arquivo .env na raiz do backend
touch .env
```

#### 3.2 Configurar variáveis de ambiente

Edite o arquivo `.env` com suas credenciais do Supabase:

```env
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua-chave-anon-publica
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role-secreta
```

#### 3.3 Criar tabelas no Supabase

Execute os seguintes comandos SQL no editor SQL do Supabase:

```sql
-- Tabela de usuários
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de medicamentos
CREATE TABLE medications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    quantity INTEGER DEFAULT 0,
    unit VARCHAR(20) DEFAULT 'unidade',
    minimum_stock INTEGER DEFAULT 10,
    expiry_date DATE,
    batch_number VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de setores
CREATE TABLE sectors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    capacity INTEGER DEFAULT 0,
    current_patients INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'Normal',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Adicionar coluna calculada para taxa de ocupação
ALTER TABLE sectors ADD COLUMN occupancy_rate DECIMAL(5,2) GENERATED ALWAYS AS (
    CASE 
        WHEN capacity > 0 THEN (current_patients::DECIMAL / capacity) * 100
        ELSE 0
    END
) STORED;

-- Tabela de dispensações
CREATE TABLE dispensations (
    id SERIAL PRIMARY KEY,
    medication_id INTEGER REFERENCES medications(id),
    sector_id INTEGER REFERENCES sectors(id),
    quantity INTEGER NOT NULL,
    patient_name VARCHAR(100),
    dispensed_by VARCHAR(100),
    notes TEXT,
    dispensed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de transferências
CREATE TABLE transfers (
    id SERIAL PRIMARY KEY,
    medication_id INTEGER REFERENCES medications(id),
    from_sector_id INTEGER REFERENCES sectors(id),
    to_sector_id INTEGER REFERENCES sectors(id),
    quantity INTEGER NOT NULL,
    reason TEXT,
    requested_by VARCHAR(100),
    approved_by VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Pendente',
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Tabela de pedidos
CREATE TABLE requests (
    id SERIAL PRIMARY KEY,
    medication_id INTEGER REFERENCES medications(id),
    sector_id INTEGER REFERENCES sectors(id),
    quantity INTEGER NOT NULL,
    urgency VARCHAR(20) DEFAULT 'Normal',
    justification TEXT,
    requested_by VARCHAR(100),
    approved_by VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Pendente',
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_at TIMESTAMP,
    fulfilled_at TIMESTAMP
);
```

#### 3.4 Popular com dados de exemplo (opcional)

```sql
-- Inserir medicamentos de exemplo
INSERT INTO medications (name, description, quantity, unit, minimum_stock, batch_number) VALUES
('Paracetamol 500mg', 'Analgésico e antitérmico', 150, 'comprimido', 50, 'PAR2024001'),
('Dipirona 500mg', 'Analgésico e antitérmico', 200, 'comprimido', 75, 'DIP2024001'),
('Omeprazol 20mg', 'Inibidor da bomba de prótons', 100, 'cápsula', 30, 'OME2024001'),
('Soro Fisiológico 0,9%', 'Solução para hidratação', 80, 'frasco', 25, 'SOR2024001'),
('Amoxicilina 500mg', 'Antibiótico', 120, 'cápsula', 40, 'AMO2024001');

-- Inserir setores de exemplo
INSERT INTO sectors (name, description, capacity, current_patients, status) VALUES
('Sala Amarela', 'Atendimento de urgência média', 20, 15, 'Normal'),
('Sala Vermelha', 'Atendimento de emergência', 10, 8, 'Alta demanda'),
('Observação', 'Pacientes em observação', 25, 18, 'Normal'),
('Pediatria', 'Atendimento pediátrico', 15, 12, 'Normal'),
('Ortopedia', 'Atendimento ortopédico', 12, 9, 'Normal');
```

## 🏃‍♂️ Executando o Projeto

### 1. Executar o Backend

```bash
cd upa-meds-control-backend
source venv/bin/activate
python src/main.py
```

O backend estará disponível em: `http://localhost:5000`

### 2. Executar o Frontend

```bash
cd upa-meds-control-frontend
pnpm run dev
```

O frontend estará disponível em: `http://localhost:5173`

## 📦 Build para Produção

### Frontend

```bash
cd upa-meds-control-frontend
pnpm run build
```

### Integração Frontend + Backend

```bash
# Copiar build do frontend para o backend
cp -r upa-meds-control-frontend/dist/* upa-meds-control-backend/src/static/
```

## 🔧 Estrutura do Projeto

```
upa-meds-control/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Navigation.jsx
│   │   │   └── ModuleCard.jsx
│   │   ├── App.jsx
│   │   └── App.css
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── backend/
    ├── src/
    │   ├── routes/
    │   │   ├── dashboard.py
    │   │   ├── medication.py
    │   │   ├── sector.py
    │   │   ├── dispensation.py
    │   │   ├── transfer.py
    │   │   ├── request.py
    │   │   └── user.py
    │   ├── supabase_models/
    │   ├── supabase_client.py
    │   ├── main.py
    │   └── static/ (build do frontend)
    ├── requirements.txt
    └── .env
```

## 🎯 Funcionalidades

- **Dashboard** com métricas em tempo real
- **Gestão de Medicamentos** (CRUD completo)
- **Controle de Estoque** com alertas de estoque baixo
- **Dispensação** de medicamentos por setor
- **Transferências** entre setores
- **Pedidos** de medicamentos
- **Relatórios** e estatísticas
- **Interface responsiva** e animada

## 🔐 Segurança

- Autenticação via Supabase Auth
- Chaves de API protegidas por variáveis de ambiente
- Validação de dados no backend
- CORS configurado adequadamente

## 🐛 Troubleshooting

### Erro de conexão com Supabase
- Verifique se as variáveis de ambiente estão corretas
- Confirme se o projeto Supabase está ativo
- Verifique se as tabelas foram criadas corretamente

### Erro de CORS
- Certifique-se de que o Flask-CORS está instalado
- Verifique se o CORS está configurado no backend

### Problemas com dependências
- Use Python 3.11+ para compatibilidade
- Reinstale o ambiente virtual se necessário
- Use pnpm para o frontend (mais rápido que npm)

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação do Supabase em: https://supabase.com/docs

---

**Desenvolvido com ❤️ para UPA Campo Grande 1**

