--  Organization and agents

SELECT o.name, oa.firstName, oa.lastName
FROM organization_agents as oa
LEFT JOIN organizations as o on oa.organizationId = o.id;


-- associations and beneficiaries
SELECT ab.id, associationId, beneficiaryId, b.name, b.gender, a.name
FROM association_beneficiaries AS ab
LEFT JOIN beneficiaries as b ON  ab.beneficiaryId = b.id
LEFT JOIN associations as a ON a.id = ab.associationId;


-- beneficiaries, agents and organizations
SELECT b.name as beneficiaryname, b.cardId, o.name as org_name, ao.firstName, ao.lastName
FROM beneficiaries AS b
JOIN organizations AS o on b.addedByOrganizationId = o.id
JOIN organization_agents AS ao on b.addedByOrganizationAgentId = ao.id;


-- organzation, agents,  and associations
SELECT o.name as organization_name, a.name as association_name, oa.firstName, oa.lastName, oa.role
FROM association_coordinators as ac
LEFT JOIN associations as a on ac.associationId = a.id
LEFT JOIN organization_agents as oa on ac.organizationAgentId = oa.id
LEFT JOIN organizations as o on a.organizationId = o.id;

--  
