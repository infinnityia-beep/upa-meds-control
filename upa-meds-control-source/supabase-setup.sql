-- UPA Meds Control - Configuração do Banco de Dados Supabase
-- Execute estes comandos no editor SQL do seu projeto Supabase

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

-- Dados de exemplo para medicamentos
INSERT INTO medications (name, description, quantity, unit, minimum_stock, batch_number) VALUES
('Paracetamol 500mg', 'Analgésico e antitérmico', 150, 'comprimido', 50, 'PAR2024001'),
('Dipirona 500mg', 'Analgésico e antitérmico', 200, 'comprimido', 75, 'DIP2024001'),
('Omeprazol 20mg', 'Inibidor da bomba de prótons', 100, 'cápsula', 30, 'OME2024001'),
('Soro Fisiológico 0,9%', 'Solução para hidratação', 80, 'frasco', 25, 'SOR2024001'),
('Amoxicilina 500mg', 'Antibiótico', 120, 'cápsula', 40, 'AMO2024001'),
('Ibuprofeno 600mg', 'Anti-inflamatório', 90, 'comprimido', 35, 'IBU2024001'),
('Captopril 25mg', 'Anti-hipertensivo', 110, 'comprimido', 45, 'CAP2024001'),
('Losartana 50mg', 'Anti-hipertensivo', 95, 'comprimido', 40, 'LOS2024001'),
('Metformina 850mg', 'Antidiabético', 85, 'comprimido', 30, 'MET2024001'),
('Sinvastatina 20mg', 'Hipolipemiante', 75, 'comprimido', 25, 'SIN2024001'),
('Atenolol 50mg', 'Beta-bloqueador', 105, 'comprimido', 35, 'ATE2024001'),
('Hidroclorotiazida 25mg', 'Diurético', 130, 'comprimido', 50, 'HID2024001'),
('Ácido Acetilsalicílico 100mg', 'Antiagregante plaquetário', 140, 'comprimido', 55, 'AAS2024001'),
('Prednisona 20mg', 'Corticosteroide', 60, 'comprimido', 20, 'PRE2024001'),
('Cefalexina 500mg', 'Antibiótico', 70, 'cápsula', 25, 'CEF2024001'),
('Azitromicina 500mg', 'Antibiótico', 55, 'comprimido', 20, 'AZI2024001'),
('Clonazepam 2mg', 'Ansiolítico', 45, 'comprimido', 15, 'CLO2024001'),
('Fluoxetina 20mg', 'Antidepressivo', 65, 'cápsula', 25, 'FLU2024001'),
('Ranitidina 150mg', 'Antiácido', 85, 'comprimido', 30, 'RAN2024001'),
('Dexametasona 4mg', 'Corticosteroide', 40, 'comprimido', 15, 'DEX2024001'),
('Furosemida 40mg', 'Diurético', 95, 'comprimido', 35, 'FUR2024001'),
('Anlodipino 5mg', 'Anti-hipertensivo', 100, 'comprimido', 40, 'ANL2024001'),
('Glibenclamida 5mg', 'Antidiabético', 80, 'comprimido', 30, 'GLI2024001');

-- Dados de exemplo para setores
INSERT INTO sectors (name, description, capacity, current_patients, status) VALUES
('Sala Amarela', 'Atendimento de urgência média', 20, 15, 'Normal'),
('Sala Vermelha', 'Atendimento de emergência', 10, 8, 'Alta demanda'),
('Observação', 'Pacientes em observação', 25, 18, 'Normal'),
('Pediatria', 'Atendimento pediátrico', 15, 12, 'Normal'),
('Ortopedia', 'Atendimento ortopédico', 12, 9, 'Normal'),
('Clínica Médica', 'Atendimento clínico geral', 18, 14, 'Normal'),
('Cardiologia', 'Atendimento cardiológico', 8, 6, 'Normal'),
('Neurologia', 'Atendimento neurológico', 6, 4, 'Normal');

-- Dados de exemplo para dispensações (últimos dias)
INSERT INTO dispensations (medication_id, sector_id, quantity, patient_name, dispensed_by, dispensed_at) VALUES
(1, 1, 2, 'João Silva', 'Enfermeira Maria', NOW() - INTERVAL '1 hour'),
(2, 2, 1, 'Ana Santos', 'Enfermeiro Pedro', NOW() - INTERVAL '2 hours'),
(3, 3, 1, 'Carlos Oliveira', 'Enfermeira Lucia', NOW() - INTERVAL '3 hours'),
(4, 1, 1, 'Mariana Costa', 'Enfermeiro João', NOW() - INTERVAL '4 hours'),
(5, 4, 3, 'Pedro Almeida', 'Enfermeira Rosa', NOW() - INTERVAL '5 hours'),
(6, 2, 2, 'Sofia Lima', 'Enfermeiro Carlos', NOW() - INTERVAL '6 hours'),
(7, 5, 1, 'Roberto Ferreira', 'Enfermeira Ana', NOW() - INTERVAL '7 hours'),
(8, 3, 2, 'Lucia Mendes', 'Enfermeiro Paulo', NOW() - INTERVAL '8 hours'),
(9, 1, 1, 'Fernando Rocha', 'Enfermeira Julia', NOW() - INTERVAL '9 hours'),
(10, 6, 1, 'Camila Souza', 'Enfermeiro Marcos', NOW() - INTERVAL '10 hours');

-- Dados de exemplo para transferências
INSERT INTO transfers (medication_id, from_sector_id, to_sector_id, quantity, reason, requested_by, status) VALUES
(1, 1, 2, 10, 'Estoque baixo na sala vermelha', 'Dr. Silva', 'Pendente'),
(3, 3, 1, 5, 'Transferência de rotina', 'Enfermeira Maria', 'Aprovada'),
(5, 4, 2, 8, 'Urgência pediátrica', 'Dr. Santos', 'Concluída'),
(7, 5, 3, 3, 'Paciente transferido', 'Enfermeiro Pedro', 'Pendente'),
(9, 6, 1, 2, 'Reposição de estoque', 'Dr. Costa', 'Aprovada');

-- Dados de exemplo para pedidos
INSERT INTO requests (medication_id, sector_id, quantity, urgency, justification, requested_by, status) VALUES
(2, 1, 50, 'Alta', 'Estoque crítico', 'Dr. Silva', 'Pendente'),
(4, 2, 20, 'Normal', 'Reposição mensal', 'Enfermeira Ana', 'Aprovado'),
(6, 3, 30, 'Média', 'Aumento da demanda', 'Dr. Santos', 'Pendente'),
(8, 4, 15, 'Normal', 'Estoque preventivo', 'Enfermeiro João', 'Atendido'),
(10, 5, 25, 'Alta', 'Pacientes críticos', 'Dr. Costa', 'Pendente');

-- Políticas de segurança (RLS - Row Level Security)
-- Habilitar RLS nas tabelas
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE sectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE dispensations ENABLE ROW LEVEL SECURITY;
ALTER TABLE transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE requests ENABLE ROW LEVEL SECURITY;

-- Políticas básicas (permitir todas as operações para usuários autenticados)
CREATE POLICY "Allow all for authenticated users" ON medications FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow all for authenticated users" ON sectors FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow all for authenticated users" ON dispensations FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow all for authenticated users" ON transfers FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow all for authenticated users" ON requests FOR ALL TO authenticated USING (true);

-- Índices para melhor performance
CREATE INDEX idx_medications_name ON medications(name);
CREATE INDEX idx_medications_quantity ON medications(quantity);
CREATE INDEX idx_sectors_status ON sectors(status);
CREATE INDEX idx_dispensations_dispensed_at ON dispensations(dispensed_at);
CREATE INDEX idx_transfers_status ON transfers(status);
CREATE INDEX idx_requests_status ON requests(status);
CREATE INDEX idx_requests_urgency ON requests(urgency);

