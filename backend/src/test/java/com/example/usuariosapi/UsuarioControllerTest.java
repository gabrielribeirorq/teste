package com.example.usuariosapi;

import com.example.usuariosapi.dto.UsuarioRequestDTO;
import com.example.usuariosapi.entity.Usuario;
import com.example.usuariosapi.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class UsuarioControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @BeforeEach
    void setUp() {
        usuarioRepository.deleteAll();
    }

    @Test
    void deveListarUsuariosVaziosNoInicio() throws Exception {
        mockMvc.perform(get("/usuarios"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void deveCriarUsuarioComDadosValidos() throws Exception {
        String payload = "{\"nome\":\"Ana\",\"email\":\"ana@email.com\",\"telefone\":\"11999999999\",\"idade\":30}";

        mockMvc.perform(post("/usuarios")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nome").value("Ana"))
                .andExpect(jsonPath("$.email").value("ana@email.com"));
    }

    @Test
    void deveAtualizarUsuarioExistente() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Carlos");
        usuario.setEmail("carlos@email.com");
        usuario.setTelefone("11888888888");
        usuario.setIdade(25);
        usuarioRepository.save(usuario);

        String payload = "{\"nome\":\"Carlos Atualizado\",\"email\":\"carlos@email.com\",\"telefone\":\"11888888888\",\"idade\":26}";

        mockMvc.perform(put("/usuarios/{id}", usuario.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Carlos Atualizado"))
                .andExpect(jsonPath("$.idade").value(26));
    }

    @Test
    void deveExcluirUsuarioExistente() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Bruno");
        usuario.setEmail("bruno@email.com");
        usuario.setTelefone("11777777777");
        usuario.setIdade(31);
        usuarioRepository.save(usuario);

        mockMvc.perform(delete("/usuarios/{id}", usuario.getId()))
                .andExpect(status().isNoContent());
    }

    @Test
    void devePermitirOrigemDoFrontendNoPreflight() throws Exception {
        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options("/usuarios")
                        .header("Origin", "http://localhost:4200")
                        .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:4200"))
                .andExpect(header().string("Access-Control-Allow-Methods", org.hamcrest.Matchers.containsString("GET")));
    }
}
